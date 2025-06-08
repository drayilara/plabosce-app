"use client";
import Paywall from "@/components/paywall/Paywall";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import affiliates from "@/lib/affiliates";
import { toast } from "react-hot-toast";

const page = () => {
  const [validCode, setValidCode] = useState("");
  const [selectedPlan, setSelectedPlan] = useState({
      plan: "3 Months Access",
      price: `${validCode ? "£80" : "£85"}`,
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_3MONTHS,
    });
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [discountMessage, setDiscountMessage] = useState("");
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [loading, setLoading] = useState(false);
  const [affiliate, setAffiliate] = useState(null);

  const { user } = useAuth();
  const router = useRouter();

  const handleSelect = (plan) => {
    console.log("selected plan: ", plan)
    setSelectedPlan(plan);
  };

  const handleSkipPayment = () => {
    router.push("/dashboard");
  }

  console.log("user: ", user);


  /* redeploy for env update */
  const paymentPlans = [
    {
      plan: "1 Month Access",
      price: `${validCode ? "£30" : "£35"}`,
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_1MONTH,
    },
    {
      plan: "2 Months Access",
      price: `${validCode ? "£50" : "£55"}`,
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_2MONTHS,
    },
    {
      plan: "3 Months Access",
      price: `${validCode ? "£80" : "£85"}`,
      priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_3MONTHS,
    },
  ];

  const validateCoupon = () => {
    setValidatingCoupon(true);
    setDiscountMessage("");
  
    setTimeout(() => {
      const selectedAffiliate = affiliates.find(({ affiliateCode }) => affiliateCode === discountCode);
      if (selectedAffiliate) {
        setDiscountMessage("Discount applied successfully!");
        setValidCode(selectedAffiliate.affiliateCode)
        setAffiliate(selectedAffiliate)
      } else {
        setDiscountMessage("Invalid discount code");
        setDiscountCode("");
      }
      setValidatingCoupon(false);
    }, 1000);
  };

  console.log("Affiliate: ", affiliate);

  const checkOutToStripe = async () => {
    setLoading(true);
    const selectedPlanData = paymentPlans.find(
      (plan) => plan.plan === selectedPlan.plan
    );
    
    if (!selectedPlanData) return toast.error("Please select a valid plan");

    try {
      const response = await fetch("/api/payments/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: selectedPlanData.priceId,
          userId: user?.id,
          userName: user?.user_metadata?.full_name,
          userEmail: user?.email,
          discountCode: validCode || null,
          affiliateId: affiliate?.id || null,
          affiliatePayout: affiliate?.payoutInPounds || null,
          promoCode: affiliate?.promoCode || null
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
        setDiscountMessage={setDiscountMessage}
        loading={loading}
        validCode={validCode}
        validatingCoupon={validatingCoupon}
      />
    </div>
  );
};

export default page;
