"use client";

import Login from "@/components/auth/Login";
import {toast} from "react-hot-toast";
import {supabase} from "@/lib/supabaseClient";;


const Page = () => {
  
 const signInWithGoogle = async () => {
  const { error, data } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: process.env.NEXT_PUBLIC_AUTH_REDIRECT_URL },
  });

  if (error) return toast.error(error.message || "Sign-in failed. Please refresh and try again");
  console.log("success:", data);
};

  return (
      <Login
        signInWithGoogle={signInWithGoogle}
      />
  );
};

export default Page;
