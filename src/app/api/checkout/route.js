// src/app/api/checkout/route.js
import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { quantity = 1 } = await request.json();

    const session = await stripe.checkout.sessions.create({
      line_items: [{
        price: process.env.STRIPE_PRICE_ID,
        quantity,
      }],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/canceled`,
      billing_address_collection: "required", // ADD THIS
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "AU"], // ADD MORE COUNTRIES
      },
      ui_mode: "hosted",
      custom_text: {
        submit: {
          message: "Your book will be printed and shipped within 3-5 business days."
        }
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}