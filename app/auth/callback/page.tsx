"use client"

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {supabase} from "@/lib/supabaseClient";
import {toast} from "react-hot-toast";
import FullPageLoading from "@/components/shared/FullPageLoading";

export const dynamic = "force-dynamic"; 

/* comment to push */
export default function Verify() {
    const router = useRouter();

    useEffect(() => {
      async function handleMagicLinkAuth() {
        const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

        if (session) {
          console.log({ session });
          console.log("Push to the correct place...")
        } else {
          console.log({ error });
          const { toast } = await import("react-hot-toast");
          toast.error("Something went wrong, we could not verify your account");
        }
      }
      handleMagicLinkAuth();
    }, [router]);

  return (
    <FullPageLoading text="Completing authentication" showTerms={true} />
  )
}