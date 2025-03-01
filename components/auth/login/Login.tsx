import OnboardingLayout from "@/app/layouts/OnboardingLayout";
import LoginWithMagicLink from "./LoginWithMargicLink";
import LoginWithGoogle from "./LoginWithGoogle";
import TermsAndPolicy from "@/components/shared/TermsAndPolicy";
const Login = ({ register, fieldPopulated, errors, handleSubmit }) => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-between items-center h-full pt-16">
        <div>
          <LoginWithMagicLink
            register={register}
            fieldPopulated={fieldPopulated}
            errors={errors}
            handleSubmit={handleSubmit}
          />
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
