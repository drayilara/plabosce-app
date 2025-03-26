"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

//this can be deleted not sure what its for but it was conflicting with the main dashboard page
const Page = () => {
  const { user } = useAuth();

  console.log("user: ", user);
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <p>Dashborad</p>
      {user && <p>Welcome to beta {user?.email}</p>}
      <Link href="/auth/login" className="text-blue-500">
        {" "}
        - Step 1: Login here
      </Link>
      <Link href="/modules" className="text-blue-500">
        {" "}
        - Go to all modules(login needed first)
      </Link>
    </div>
  );
};

export default Page;
