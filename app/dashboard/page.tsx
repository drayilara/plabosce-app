"use client"
import { useAuth } from "@/context/AuthContext";

const Page = () => {
  const {user} = useAuth();

  return <div>Dashboard</div>;
};

export default Page;