import TermsAndPolicy from "@/components/shared/TermsAndPolicy";
import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import { HashLoader } from "react-spinners";

const FullPageLoading = ({text, showTerms = false}) => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-center gap-2 items-center h-[95%]">
            <div className="mb-4">
            <HashLoader color="#005AFF" loading={true} size={50} /> 
            </div>
            <h5>{text}</h5>
      </section>
      {showTerms && <TermsAndPolicy />}
    </OnboardingLayout>
  );
};

export default FullPageLoading;
