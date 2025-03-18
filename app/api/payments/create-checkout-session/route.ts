import { NextResponse } from "next/server";
import stripe from "@/lib/payment-utils/stripe-client";

export async function POST(request) {
  //extracting request
  const { priceId, userId } = await request.json();

  //creating checkout session
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.BASE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.BASE_URL}/dashboard`,
    metadata: { userId },
  });
}
