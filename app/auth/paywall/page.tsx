"use client";
import Paywall from "@/components/paywall/Paywall";
import { useState } from "react";

const page = () => {
  const [selectedPlan, setSelectedPlan] = useState("Trial");
  const handleSelect = (plan) => {
    setSelectedPlan(plan);
  };
  return (
    <div>
      <Paywall handleSelect={handleSelect} selected={selectedPlan} />
    </div>
  );
};

export default page;
