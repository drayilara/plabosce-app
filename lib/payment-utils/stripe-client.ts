import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SK, {
  apiVersion: "2025-02-24.acacia",
});

export default stripe;
