"use client";
import Login from "@/components/auth/login/Login";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const page = () => {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm();
  const [fieldPopulated, setFieldPopulated] = useState(false);
  const router = useRouter();

  // Watch for email field changes
  const emailValue = watch("email", "");
  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/auth/verifyAuthentication");
  };

  useEffect(() => {
    setFieldPopulated(emailValue.trim() !== ""); // Check if field is populated
  }, [emailValue]);
  return (
    <div>
      <Login
        register={register}
        fieldPopulated={fieldPopulated}
        errors={errors}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default page;
