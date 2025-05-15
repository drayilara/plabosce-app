"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useNetworkState, useInterval } from "react-use";
import { nanoid } from "nanoid";

type NetCtx = { offline: boolean; slow: boolean };

const NetworkStatusContext = createContext<NetCtx | null>(null);
const PING_URL = "/ping.txt";

export const NetworkStatusProvider = ({ children }: { children: React.ReactNode }) => {
  const net = useNetworkState();
  const [slow, setSlow] = useState(false);

  /* update 'slow' whenever Network-Information API values change */
  useEffect(() => {
    if (net.effectiveType === undefined) return;
    const { effectiveType, downlink } = net;
    const isSlow =
      effectiveType === "slow-2g" ||
      effectiveType === "2g" ||
      effectiveType === "3g" ||
      (effectiveType === "4g" && (downlink ?? 10) < 3);
    setSlow(isSlow);
  }, [net.effectiveType, net.downlink]);

  /* fallback RTT ping for browsers without the API */
  useInterval(async () => {
    if (net.effectiveType) return;     // API present; no ping needed
    const start = performance.now();
    try {
      await fetch(`${PING_URL}?${nanoid()}`, { cache: "no-store" });
      const rtt = performance.now() - start;
      setSlow(rtt > 800);
    } catch {
      /* offline handled by useNetworkState */
    }
  }, 7000);

  return (
    <NetworkStatusContext.Provider value={{ offline: !net.online, slow }}>
      {children}
    </NetworkStatusContext.Provider>
  );
};

export const useNetworkStatus = () => {
  const ctx = useContext(NetworkStatusContext);
  if (!ctx) throw new Error("useNetworkStatus must be used inside NetworkStatusProvider");
  return ctx;
};
