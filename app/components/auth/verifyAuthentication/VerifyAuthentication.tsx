import Button from "@/app/components/shared/Button";
import TermsAndPolicy from "@/app/components/shared/TermsAndPolicy";
import OnboardingLayout from "@/app/layouts/OnboardingLayout";
const VerifyAuthentication = () => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-between items-center h-full">
        <div>
          <div className="text-center text-[#0c0d00] text-[26px] font-bold font-['Oswald'] mb-2">
            Check your inbox
          </div>
          <div className="text-center">
            <span className="text-[#0c0d00] text-sm font-normal font-['Inter'] leading-tight">
              We’ve sent a link to{" "}
            </span>
            <span className="text-[#0c0d00] text-sm font-bold font-['Inter'] leading-tight">
              elegacli...@gmail.com
            </span>
            <span className="text-[#0c0d00] text-sm font-normal font-['Inter'] leading-tight">
              , click on that link to access Plabosce.
            </span>
          </div>
          <Button
            colorScheme="yellow"
            extraStyles="font-bold leading-tight mt-8"
          >
            Open Mail
          </Button>
        </div>

        <TermsAndPolicy />
      </section>
    </OnboardingLayout>
  );
};

export default VerifyAuthentication;
