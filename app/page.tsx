"use client";
import LandingPage from "@/components/landingPage/LandingPage";
import React from "react";
import useReferral from "@/hooks/useReferral";

const page = () => {
  useReferral();
  return (
    <div>
      <LandingPage />
    </div>
  );
};

export default page;
