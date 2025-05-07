import { NextResponse } from "next/server";
import stripe from "@/lib/payment-utils/stripe-client";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export const config = {
  api: {
    bodyParser: false,
  },
};

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
console.log(webhookSecret);

export async function POST(request: Request) {
  console.log("webhook");
  let event;

  const rawBody = await request.text();
  const signature = request.headers.get("Stripe-Signature") as string;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    console.log("Webhook event received:", event);
  } catch (err: any) {
    console.error("Error verifying webhook:", err.message);
    return NextResponse.json(
      { error: "Webhook verification failed" },
      { status: 400 }
    );
  }

  // Handle the event
  if (event.type === "checkout.session.completed") {
    await handleSuccessfulPayment(event.data.object);
  } else {
    console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}

async function handleSuccessfulPayment(session: any) {
  try {
    const userId = session.metadata?.userId;

    if (!userId) {
      console.error("No userId found in  metadata.");
      return;
    }

    const priceId = session.metadata?.priceId;
    if (!priceId) {
      console.error("No price ID found .");
      return;
    }

    let selectedPlan;
    if (priceId === process.env.NEXT_PUBLIC_STRIPE_PRICE_3MONTHS) {
      selectedPlan = "3 Months Access";
    } else if (priceId === process.env.NEXT_PUBLIC_STRIPE_PRICE_6MONTHS) {
      selectedPlan = "6 Months Access";
    } else if (priceId === process.env.NEXT_PUBLIC_STRIPE_PRICE_1MONTH) {
      selectedPlan = "1 Month Access";
    } else {
      console.error(`Unknown price ID: ${priceId}`);
      return;
    }

    // determine months to add based on the plan
    const monthsToAdd =
      {
        "1 Month Access": 1,
        "3 Months Access": 3,
        "6 Months Access": 6,
      }[selectedPlan] || 0;

    // Set expiration date
    const expirationDate = new Date();

    expirationDate.setMonth(expirationDate.getMonth() + monthsToAdd);

    const subscriptionData = {
      plan: selectedPlan,
      status: "paid",
      created_at: new Date(session.created * 1000).toISOString(),
      expiration_date: expirationDate.toISOString(),
    };

    const { data: updatedUser, error } = await supabaseAdmin
      .from("users")
      .update({ subscription: subscriptionData })
      .eq("id", userId);
    console.log("User After Update:", updatedUser);
    if (error) {
      console.error("Error updating user field:", error);
      return null;
    } else {
      console.log(
        `Stored one-time payment for user ${userId}, Plan: ${selectedPlan}`
      );
    }
  } catch (err: any) {
    console.error("Error processing payment:", err);
  }
}
