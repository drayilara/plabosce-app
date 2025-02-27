import { useForm } from "react-hook-form";
import Button from "@/app/components/shared/Button";
import ErrorDialog from "@/app/components//shared/ErrorDialog";
import CancelIcon from "@/app/components//icons/CancelIcon";
const LoginWithMagicLink = () => {
  return (
    <form className="w-full  flex-col  items-center flex ">
      <h1 className="text-center text-[#0c0d00] text-[26px] font-bold font-['Oswald'] mb-2">
        Login or sign up
      </h1>
      <div className="text-center text-[#0c0d00] text-sm leading-tight">
        Practice smarter, boost your confidence, and ace the exam with Plabosce.
      </div>
      <div className="flex justify-between items-center h-[43px] mt-10 w-full">
        <input
          className="h-full py-2 placeholder-[#a0a0a0] text-[#0c0d00] text-lg font-bold font-['Oswald'] max-w-md w-full outline-none focus:border-0 "
          placeholder="Enter email"
          type="email"
        />
        <CancelIcon />
      </div>
      <ErrorDialog />
      <Button colorScheme="light" extraStyles="font-bold leading-tight mt-8">
        Send magic link
      </Button>
      <button className="  text-center  text-sm " type="submit"></button>
    </form>
  );
};

export default LoginWithMagicLink;
