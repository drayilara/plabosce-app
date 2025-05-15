"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { toast } from "react-hot-toast";
import { useNetworkStatus } from "@/context/NetworkContext";

const EXCLUDE: string[] = ["/", "/auth/login"];

export default function NetworkNotifier() {
  const { offline, slow } = useNetworkStatus();
  const pathname = usePathname();

  /* don’t show anything on excluded routes */
  const suppressed = EXCLUDE.includes(pathname);

  useEffect(() => {
    if (suppressed) return;

    if (offline) toast.error("You’re offline.", { id: "offline" });
    else toast.dismiss("offline");
  }, [offline, suppressed]);

  useEffect(() => {
    if (suppressed) return;

    if (!offline && slow)
      toast("Your network is slow.", { id: "slow", icon: "🐢", duration: 6000 });
    else toast.dismiss("slow");
  }, [slow, offline, suppressed]);

  return null;
}
