import AuthAndOnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import LoginWithMagicLink from "./LoginWithMargicLink";
import LoginWithGoogle from "./LoginWithGoogle";
import TermsAndPolicy from "@/components/shared/TermsAndPolicy";

const Login = ({ register, fieldPopulated, errors, handleSubmit, handleClear, signInWithGoogle }) => {
  return (
    <AuthAndOnboardingLayout>
      <section className="flex flex-col justify-between items-center h-full px-[24px] pt-[64px] pb-[16px]">
        <div className="flex flex-col items-center justify-center gap-[100px]">
          <LoginWithMagicLink
            handleClear={handleClear}
            register={register}
            fieldPopulated={fieldPopulated}
            errors={errors}
            handleSubmit={handleSubmit}
          />
          {/* <span className=" justify-center items-center flex text-center text-[#9896b1] text-xs  leading-none my-3">
            OR
          </span> */}
          <LoginWithGoogle signInWithGoogle={signInWithGoogle} />
        </div>
        <TermsAndPolicy />
      </section>
    </AuthAndOnboardingLayout>
  );
};

export default Login;
