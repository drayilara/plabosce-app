"use client";
import Paywall from "@/components/paywall/Paywall";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

const page = () => {
  const [selectedPlan, setSelectedPlan] = useState("3 Months Access");
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [discountCode, setDiscountCode] = useState(null);
  const [discountMessage, setDiscountMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const router = useRouter();

  const handleSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleSkipPayment = () => {
    router.push("/dashboard");
  }


  /* redeploy for env update */
  const paymentPlans = [
    {
      plan: "1 Month Access",
      price: "£30",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_1MONTH,
    },
    {
      plan: "2 Months Access",
      price: "£50",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_2MONTHS,
    },
    {
      plan: "3 Months Access",
      price: "£80",
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_3MONTHS,
    },
  ];

  const validateCoupon = () => {
    if (discountCode === process.env.NEXT_PUBLIC_EARLY_STRIPE_COUPON_ID) {
      setDiscountMessage("success");
    } else {
      setDiscountMessage("error");
      setDiscountCode(null);
    }
  };

  const checkOutToStripe = async () => {
    setLoading(true);
    const selectedPlanData = paymentPlans.find(
      (plan) => plan.plan === selectedPlan
    );
    
    if (!selectedPlanData) return console.log("Please select a valid plan");

    try {
      const response = await fetch("/api/payments/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: selectedPlanData.priceId,
          userId: user?.id,
          discountCode,
        }),
      });

      const data = await response.json();
      if (data.url) {
        router.push(data.url);
      } else {
        alert("Error creating checkout session");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Paywall
        handleSelect={handleSelect}
        selected={selectedPlan}
        paymentPlans={paymentPlans}
        handleCancel={handleSkipPayment}
        onClick={checkOutToStripe}
        showCouponInput={showCouponInput}
        discountCode={discountCode}
        setDiscountCode={setDiscountCode}
        validateCoupon={validateCoupon}
        setShowCouponInput={setShowCouponInput}
        discountMessage={discountMessage}
        loading={loading}
      />
    </div>
  );
};

export default page;
