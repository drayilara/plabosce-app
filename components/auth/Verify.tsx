import TermsAndPolicy from "@/components/shared/TermsAndPolicy";
import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";

const VerifyAuth = () => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-center gap-2 items-center h-[95%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
        >
          <circle cx="28" cy="28" r="28" fill="#DAFC08" />
              </svg>
              
            <h5>Completing authentication...</h5>
      </section>
      <TermsAndPolicy />
    </OnboardingLayout>
  );
};

export default VerifyAuth;
