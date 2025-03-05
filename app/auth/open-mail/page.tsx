"use client";

import OpenMailBox from "@/components/auth/OpenMailBox";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const OpenMail = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const onButtonClick = () => {
    window.open("https://mail.google.com/mail/u/0/#inbox", "_blank");
  };

  return (
    <div>
      <OpenMailBox onButtonClick={onButtonClick} email={email}/>
    </div>
  );
};


export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OpenMail />
    </Suspense>
  );
}
