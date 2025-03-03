import Button from "@/components/shared/Button";
import TermsAndPolicy from "@/components/shared/TermsAndPolicy";
import OnboardingLayout from "@/app/layouts/OnboardingLayout";
const VerifyAuthentication = () => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-between items-center h-full pt-16">
        <div>
          <h2 className="text-center text-[#0c0d00] text-[26px] font-bold  mb-2">
            Check your inbox
          </h2>
          <div className="text-center">
            <span className="text-[#0c0d00] text-sm font-normal  leading-tight">
              We’ve sent a link to{" "}
            </span>
            <span className="text-[#0c0d00] text-sm font-bold  leading-tight">
              elegacli...@gmail.com
            </span>
            <span className="text-[#0c0d00] text-sm font-normal  leading-tight">
              , click on that link to access Plabosce.
            </span>
          </div>
          <div className="flex justify-center">
            <Button
              colorScheme="yellow"
              extraStyles="font-bold leading-tight mt-8"
            >
              Open Mail
            </Button>
          </div>
        </div>

        <TermsAndPolicy />
      </section>
    </OnboardingLayout>
  );
};

export default VerifyAuthentication;
