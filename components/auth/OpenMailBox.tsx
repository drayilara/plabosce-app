import Button from "@/components/shared/Button";
import TermsAndPolicy from "@/components/shared/TermsAndPolicy";
import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import truncateEmail from "@/lib/truncateEmail";


const OpenMailBox = ({onButtonClick, email}) => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-between items-center h-full px-[24px] pt-[64px] pb-[16px]">
        <div>
          <h2 className="text-center text-[#0c0d00] text-[26px] font-bold  mb-2">
            Check your inbox
          </h2>
          <div className="text-center">
            <span className="text-[#0c0d00] text-sm font-normal  leading-tight">
              We’ve sent a link to{" "}
            </span>
            <span className="text-[#0c0d00] text-sm font-bold  leading-tight">
              {truncateEmail(email)}
            </span>
            <span className="text-[#0c0d00] text-sm font-normal  leading-tight">
              , click on that link to access Plabosce.
            </span>
          </div>
          <div className="flex justify-center">
            <Button
              onClick={onButtonClick}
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

export default OpenMailBox;
