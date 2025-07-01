import { NextResponse } from "next/server";
import stripe from "@/lib/payment-utils/stripe-client";
import { log } from "@/lib/slackLogger";

const ENDPOINT_NAME = "/api/create-checkout-session";

 const paymentPlans = [
    {
      plan: "1 Month Access",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_1MONTH,
    },
    {
      plan: "2 Months Access",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_2MONTHS,
    },
    {
      plan: "3 Months Access",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_3MONTHS,
    },
  ];

export async function POST(request) {

  let payload: any = {};

  let planName: string = "Unknown Plan"; 

  try {

    payload = await request.json();

    const {
          priceId,
          userId,
          userEmail,
          userName,
          discountCode = null,
          affiliateId = null,
          affiliatePayout = null,
          promoCode = null,
        } = payload;

         const selectedPlan = paymentPlans.find((p) => p.priceId === priceId);
        if (selectedPlan) {
          planName = selectedPlan.plan;
        }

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

    log({
      level: "info",
      message: "User created a checkout session.",
      context: {...payload, plan: planName},
      endpoint: ENDPOINT_NAME,
    });
    


    /* @ts-ignore */
    const session = await stripe.checkout.sessions.create(params);

    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error) {
    console.error("Error creating Stripe Checkout session:", error);

    log({
      level: "error",
      message: "Error creating a checkout session.",
      context: {
        ...payload,
        plan: planName,
        errorMessage: error.message,
        errorStack: error.stack,

      },
      endpoint: ENDPOINT_NAME,
    });
    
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
