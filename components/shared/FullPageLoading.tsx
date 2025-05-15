import TermsAndPolicy from "@/components/shared/TermsAndPolicy";
import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import Lottie from "lottie-react";
import spinner from "@/public/lottie-spinner.json"; 

const FullPageLoading = ({text, showTerms = false}) => {
  return (
    <OnboardingLayout>
      <section className="flex flex-col justify-center gap-2 items-center h-[95%]">
            <Lottie
              animationData={spinner}
              loop={true}
              autoplay
              style={{ width: 240, height: 240 }}
            />
            <h5>{text}</h5>
      </section>
      {showTerms && <TermsAndPolicy />}
    </OnboardingLayout>
  );
};

export default FullPageLoading;
