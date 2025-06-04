// hooks/useReferral.js
"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export default function useReferral() {

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");

    if (ref && !localStorage.getItem("referral")) {
      track("ReferralLanding", { code: ref });

      try {
        localStorage.setItem("referral", ref);
      } catch (error) {
        console.error("Error setting referral", error); 
      }
    }
  }, []); 
}
