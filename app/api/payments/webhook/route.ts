import { NextResponse } from "next/server";
import stripe from "@/lib/payment-utils/stripe-client";
import { createClient } from "@supabase/supabase-js";
import appendAffiliateRow from "@/lib/google-sheet";

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export const config = {
  api: {
    bodyParser: false,
  },
};

export interface AffiliateRow {
  timestamp: string; // → goes into column A
  userId: string; // → column B
  userEmail: string; // → column C
  affiliateId: string; // → column D
  promoCode?: string; // → column E
  affiliateCode?: string; // → column F (if you actually need it)
  commissionAmount: string; // → column G
  checkoutSessionId: string; // → column H
  status?: string; // → column I
}

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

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

  if (event.type === "checkout.session.completed") {
    const session = event.data.object

    const  {
          affiliatePayout,
          userEmail,
          discountCode,
          userId,
          promoCode,
          affiliateId,
        } = session.metadata;

        if(promoCode) {
          const row = {

            timestamp: new Date().toLocaleString("en-US", {
                year:   "numeric",
                month:  "2-digit",
                day:    "2-digit",
                hour:   "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
              }),
              userId,
              userEmail,
              affiliateId,
              affiliateCode: discountCode,
              promoCode,
              commissionAmount: affiliatePayout,
              checkoutSessionId: session.id,
              status: "Pending"
            }

            await appendAffiliateRow(row)
        }

    console.log("session: ", session)
    console.log("metadata: ", session.metadata)
    await handleSuccessfulPayment(session);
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
    } else if (priceId === process.env.NEXT_PUBLIC_STRIPE_PRICE_2MONTHS) {
      selectedPlan = "2 Months Access";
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
        "2 Months Access": 2,
        "3 Months Access": 3,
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

    /* dump the sub data as well at this point */

    const { data: updatedUser, error } = await supabaseAdmin
      .from("users")
      .update({ subscription: subscriptionData, stripe: session })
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
