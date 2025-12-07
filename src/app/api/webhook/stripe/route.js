// src/app/api/webhook/stripe/route.js
import { headers } from "next/headers";
import Stripe from "stripe";
import { Resend } from "resend";
import { getCustomerConfirmationEmail } from "@/lib/emails/customer-confirmation";
import { createPrintJobWithFiles, createPrintJobWithFileUrls } from "@/lib/lulu/print-job-enhanced";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    
    if (session.payment_status === "paid") {
      // ✅ Retrieve full session
      const fullSession = await stripe.checkout.sessions.retrieve(session.id);

      const customerEmail = fullSession.customer_details?.email;
      const customerName = fullSession.customer_details?.name;
      
      // ✅ FIXED: Get shipping address from the correct nested path
      const shippingInfo = fullSession.collected_information?.shipping_details;
      const shippingAddress = shippingInfo?.address;
      const shippingName = shippingInfo?.name || customerName;
      
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

      console.log("📦 Collected information:", JSON.stringify(fullSession.collected_information, null, 2));
      console.log("📦 Shipping details:", {
        name: shippingName,
        email: customerEmail,
        address: shippingAddress
      });

      // Verify we have shipping address
      if (!shippingAddress) {
        console.error("❌ No shipping address found in session");
        console.error("Full collected_information:", fullSession.collected_information);
        return new Response(JSON.stringify({ error: "No shipping address" }), { status: 400 });
      }

      // ✅ Create a shipping_details object in the format your Lulu functions expect
      const enhancedSession = {
        ...fullSession,
        shipping_details: {
          name: shippingName,
          address: shippingAddress
        }
      };

      // Create Lulu print job
      let printJobId = null;
      try {
        // Option 1: Upload PDFs from local files
        if (process.env.LULU_INTERIOR_PDF_PATH && process.env.LULU_COVER_PDF_PATH) {
          console.log("Using local PDF upload method...");
          const printJob = await createPrintJobWithFiles(
            enhancedSession, 
            { quantity: 1 }
          );
          printJobId = printJob.id;
          console.log("✅ Lulu print job created (file upload method):", printJobId);
        }
        // Option 2: Use pre-uploaded PDF URLs
        else if (process.env.LULU_INTERIOR_PDF_URL && process.env.LULU_COVER_PDF_URL) {
          console.log("Using pre-uploaded PDF URLs method...");
          const printJob = await createPrintJobWithFileUrls(
            enhancedSession,
            {
              interior: process.env.LULU_INTERIOR_PDF_URL,
              cover: process.env.LULU_COVER_PDF_URL,
            },
            { quantity: 1 }
          );
          printJobId = printJob.id;
          console.log("✅ Lulu print job created (URL method):", printJobId);
        }
        else {
          throw new Error(
            "Lulu configuration missing. Set either:\n" +
            "1. LULU_INTERIOR_PDF_PATH + LULU_COVER_PDF_PATH\n" +
            "2. LULU_INTERIOR_PDF_URL + LULU_COVER_PDF_URL"
          );
        }
      } catch (luluError) {
        console.error("❌ Failed to create Lulu print job:", luluError);
        console.error("Lulu error details:", JSON.stringify(luluError, null, 2));
        // Don't fail the webhook - email will still be sent
      }

      // Send customer confirmation email
      try {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL,
          to: customerEmail,
          subject: "Your Paper Jumpsuit Order Confirmation",
          html: getCustomerConfirmationEmail(customerName, fullSession, shippingAddress, siteUrl),
        });

        console.log("📧 Email sent successfully to:", customerEmail);
      } catch (emailError) {
        console.error("❌ Email sending failed:", emailError);
      }
    }
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 });
}