"use client";
import Paywall from "@/components/paywall/Paywall";
import { useState } from "react";

const page = () => {
  const [selectedPlan, setSelectedPlan] = useState("Trial");
  const handleSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const paymentPlans = [
    {
      plan: "Premium",
      price: "$7.99 / mo",
    },
    {
      plan: "Trial",
      price: "Free",
    },
  ];

  return (
    <div>
      <Paywall
        handleSelect={handleSelect}
        selected={selectedPlan}
        paymentPlans={paymentPlans}
        handleCancel={() => {}}
      />
    </div>
  );
};

export default page;
