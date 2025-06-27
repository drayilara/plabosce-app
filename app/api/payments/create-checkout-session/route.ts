import { NextResponse } from "next/server";
import stripe from "@/lib/payment-utils/stripe-client";

/* I need to log payment  intent here */

export async function POST(request) {
  try {
        const {
          priceId,
          userId,
          userEmail,
          userName,
          discountCode = null,
          affiliateId = null,
          affiliatePayout = null,
          promoCode = null,
        } = await request.json();

        console.log({
          priceId,
          userId,
          userEmail,
          userName,
          discountCode,
          affiliateId,
          affiliatePayout,
          promoCode,
        })

        const params = {
          payment_method_types: ["card"],
          line_items: [{ price: priceId, quantity: 1 }],
          mode: "payment",
          customer_email: userEmail,
          success_url: `${process.env.BASE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${process.env.BASE_URL}/dashboard`,
          metadata: {
            userId,
            priceId,
            userEmail,
            userName,
            discountCode: discountCode || "",
            affiliateId: affiliateId || "",
            affiliatePayout: affiliatePayout || "",
            promoCode: promoCode || "",
          },
        };

    if (promoCode) {
          /* @ts-ignore */
          params.discounts = [{ promotion_code: promoCode }];
    }
    


    /* @ts-ignore */
    const session = await stripe.checkout.sessions.create(params);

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
