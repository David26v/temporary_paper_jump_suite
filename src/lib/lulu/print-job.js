// src/app/api/webhook/lulu/route.js
// Lulu webhook handler for print job status updates and tracking information

import { headers } from "next/headers";
import { Resend } from "resend";
import { getTrackingEmail } from "@/lib/emails/tracking";
import getLuluClient from "@/lib/lulu/client";

export async function POST(request) {
  try {
    const luluClient = getLuluClient();
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const headersList = await headers();
    
    // Verify webhook signature if Lulu provides one
    // (Check Lulu documentation for webhook verification method)
    const signature = headersList.get("x-lulu-signature");
    
    // For now, we'll trust the webhook (in production, verify signature)
    // if (signature && !verifyLuluSignature(body, signature)) {
    //   return new Response("Invalid signature", { status: 401 });
    // }

    const eventType = body.event_type || body.type;
    const printJob = body.print_job || body.data;

    console.log("Lulu webhook received:", eventType, printJob?.id);

    // Handle different event types
    switch (eventType) {
      case "print_job.shipped":
      case "print_job.status_changed":
        // Check if print job is shipped and has tracking info
        if (printJob?.status === "SHIPPED" || printJob?.status === "shipped") {
          await handleShippedPrintJob(printJob, luluClient, resend);
        }
        break;

      case "print_job.completed":
        // Print job completed, check for tracking
        if (printJob?.tracking_number || printJob?.trackingNumber) {
          await handleShippedPrintJob(printJob, luluClient, resend);
        }
        break;

      default:
        console.log("Unhandled Lulu webhook event:", eventType);
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
  } catch (error) {
    console.error("Lulu webhook error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500 }
    );
  }
}

/**
 * Handle a shipped print job - send tracking email to customer
 */
async function handleShippedPrintJob(printJob, luluClient, resend) {
  try {
    // Get full print job details to retrieve customer email
    const fullPrintJob = await luluClient.getPrintJobStatus(printJob.id);
    
    const trackingNumber = printJob.tracking_number || printJob.trackingNumber || fullPrintJob.tracking_number;
    const carrier = printJob.carrier || fullPrintJob.carrier || "Lulu";
    const externalId = printJob.external_id || printJob.externalId || fullPrintJob.external_id;
    const shippingAddress = printJob.shipping_address || fullPrintJob.shipping_address;

    if (!trackingNumber) {
      console.log("No tracking number available for print job:", printJob.id);
      return;
    }

    if (!shippingAddress || !shippingAddress.email) {
      console.error("No customer email found for print job:", printJob.id);
      return;
    }

    const customerEmail = shippingAddress.email;
    const customerName = shippingAddress.name || "Customer";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    // Send tracking email
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: customerEmail,
      subject: "Your Paper Jumpsuit Has Shipped - Tracking Information",
      html: getTrackingEmail(
        customerName,
        trackingNumber,
        carrier,
        externalId || printJob.id,
        siteUrl
      ),
    });

    console.log("Tracking email sent successfully to:", customerEmail, "for print job:", printJob.id);
  } catch (error) {
    console.error("Failed to send tracking email:", error);
    throw error;
  }
}