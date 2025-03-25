import Button from "@/components/shared/Button";
import ErrorDialog from "@/components/shared/ErrorDialog";
import CancelIcon from "@/components/icons/CancelIcon";

const LoginWithMagicLink = ({
  register,
  fieldPopulated,
  errors,
  handleSubmit,
  handleClear,
}) => {
  return (
    <form className="w-full  flex  flex-col  items-center">
      <h1 className="text-center text-[#0c0d00] text-[26px] font-bold  mb-2">
        Login or sign up
      </h1>
      <div className="text-center text-[#0c0d00] text-sm leading-tight">
        Practice smarter, boost your confidence, and ace the exam with Plabosce.
      </div>
      {/* <div className="flex justify-between items-center h-[43px] mt-10 w-full">
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            },
          })}
          className="h-full py-2 placeholder-[#a0a0a0] text-[#0c0d00] text-lg font-bold font-['Oswald'] max-w-md w-full outline-none focus:border-0 "
          placeholder="Enter your email"
          type="email"
        />
        {fieldPopulated && <div onClick={handleClear} className="cursor-pointer"><CancelIcon  /></div>}
      </div>
      {errors.email && <ErrorDialog />}
      <Button
        colorScheme={fieldPopulated ? "yellow" : "light"}
        extraStyles="font-bold leading-tight mt-8"
        type="submit"
        onClick={handleSubmit}
      >
        Send magic link
      </Button> */}
    </form>
  );
};

export default LoginWithMagicLink;
