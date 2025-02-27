import OnboardingLayout from "@/app/layouts/OnboardingLayout";
import { useForm } from "react-hook-form";
import LoginWithMagicLink from "./LoginWithMargicLink";
import LoginWithGoogle from "./LoginWithGoogle";
import TermsAndPolicy from "@/app/components/shared/TermsAndPolicy";
const Login = () => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-between items-center h-full">
        <div>
          <LoginWithMagicLink />
          <span className=" justify-center items-center flex text-center text-[#9896b1] text-xs  leading-none my-3">
            OR
          </span>
          <LoginWithGoogle />
        </div>
        <TermsAndPolicy />
      </section>
    </OnboardingLayout>
  );
};

export default Login;
