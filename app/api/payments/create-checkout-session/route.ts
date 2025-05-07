import { NextResponse } from "next/server";
import stripe from "@/lib/payment-utils/stripe-client";
import { updateUserField } from "@/lib/db/prod";

export async function POST(request) {
  try {
    const { priceId, userId, discountCode } = await request.json();

    // only these two price IDs get the coupon
    const discountablePriceIds = [
      process.env.NEXT_PUBLIC_STRIPE_PRICE_3MONTHS,
      process.env.NEXT_PUBLIC_STRIPE_PRICE_6MONTHS,
    ];

    // build discounts array conditionally
    const discounts = [];
    if (discountCode && discountablePriceIds.includes(priceId)) {
      discounts.push({ coupon: process.env.STRIPE_COUPON_ID });
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "payment",
      discounts,
      success_url: `${process.env.BASE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/dashboard`,
      metadata: { userId, priceId },
    });
    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error) {
    console.error("Error creating Stripe Checkout session:", error);

    if (error.raw && error.raw.message) {
      return NextResponse.json(
        { error: `Stripe API error: ${error.raw.message}` },
        { status: 400 }
      );
    }

    // General error fallback
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
