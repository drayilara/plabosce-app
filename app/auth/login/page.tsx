"use client";

import Login from "@/components/auth/Login";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import signInWithMagicLink from "@/lib/signInWithMagicLink";
import {toast} from "react-hot-toast";
import {supabase} from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

const Page = () => {
  const {
    register,
    watch,
    resetField,
    formState: { errors },
  } = useForm();

  const { user } = useAuth();
  
  console.log({user});

  const [fieldPopulated, setFieldPopulated] = useState(false);

  const router = useRouter();

  const emailValue = watch("email", "");

  useEffect(() => {
    if(user) {
      router.push("/dashboard");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await signInWithMagicLink(emailValue);
    if(response?.success) {
      router.push("/auth/open-mail?email=" + emailValue);
    }else {
      console.log(response?.message);
      toast.error("Something went wrong");
    }
  };

  const handleClear = () => {
    resetField("email");
    setFieldPopulated(false);
  };

  useEffect(() => {
    setFieldPopulated(emailValue.trim() !== "");
  }, [emailValue]);

  const signInWithGoogle = async () => {
    const { error, data } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: process.env.NEXT_PUBLIC_AUTH_REDIRECT_URL,
      },
    }); 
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
