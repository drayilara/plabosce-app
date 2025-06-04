"use client";

import Login from "@/components/auth/Login";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import signInWithMagicLink from "@/lib/signInWithMagicLink";
import {toast} from "react-hot-toast";
import {supabase} from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import { track } from "@vercel/analytics";

const Page = () => {
  const {
    register,
    watch,
    resetField,
    formState: { errors },
  } = useForm();

  const { user } = useAuth();

  const [referralCode, setReferralCode] = useState(null);
  

  const [fieldPopulated, setFieldPopulated] = useState(false);

  const router = useRouter();


  useEffect(() => {
    if(user) {
      router.push("/dashboard");
    }
  }, [user]);

   useEffect(() => {
     try {
       const stored = localStorage.getItem("referral");
       if (stored) setReferralCode(stored);
     } catch {}
   }, []);

  const handleSubmit = async (e) => {
  };

  const handleClear = () => {
    resetField("email");
    setFieldPopulated(false);
  };


  const signInWithGoogle = async () => {
    const { error, data } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: process.env.NEXT_PUBLIC_AUTH_REDIRECT_URL,
      },
    }); 
    if (referralCode) {
      track("ReferralSignup", { code: referralCode });
       localStorage.removeItem("referral");
    }
    if (error) {
      toast.error("something went wrong");
    } else {
      console.log("success: ", data)
    }
  };

  return (
      <Login
        register={register}
        fieldPopulated={fieldPopulated}
        errors={errors}
        handleClear={handleClear}
        handleSubmit={handleSubmit}
        signInWithGoogle={signInWithGoogle}
      />
  );
};

export default Page;
