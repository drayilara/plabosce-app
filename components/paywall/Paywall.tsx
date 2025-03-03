import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import CancelIcon from "../icons/CancelIcon";
import Button from "../shared/Button";
import Check from "../icons/Check";

const Paywall = ({ onClick = () => {}, selected = "trial", handleSelect }) => {
  const paymentPlans = [
    {
      plan: "Premium",
      price: "$7.99 / mo",
    },
    {
      plan: "Trial",
      price: "Free",
    },
  ];
  return (
    <OnboardingLayout>
      <div className="flex flex-col items-center justify-between h-full">
        <div className="flex w-full justify-end mt-6">
          <CancelIcon />
        </div>
        <div>
          <h3 className="text-center text-[#0c0d00] text-[26px] font-bold mb-3">
            Choose your plan
          </h3>
          <p className="text-center text-[#767676] text-sm font-medium leading-tight mb-10">
            Have all access to 100+ resource materials to enable you ace your
            next PLAB2 exam.
          </p>
          <div className="w-full bg-[#f6f6f6] gap-2 p-2 flex flex-col items-center rounded-3xl">
            {paymentPlans.map((paymentPlan, index) => (
              <button
                className="h-11 p-3 bg-white rounded-2xl justify-between items-center flex w-full"
                key={paymentPlan.plan}
                onClick={() => handleSelect(paymentPlan.plan)}
              >
                <div className=" h-5 justify-start items-center gap-2 flex">
                  <div
                    className={`w-4 h-4 flex items-center justify-center ${
                      selected === paymentPlan.plan
                        ? "bg-[#0627ee]"
                        : "border border-[#EFEFEF]"
                    } rounded-full`}
                  >
                    {selected === paymentPlan.plan && <Check />}
                  </div>
                  <div className=" text-[#0c0d00] text-sm font-bold leading-tight">
                    {paymentPlan.plan}
                  </div>
                </div>
                <div className="text-right text-[#0c0d00] text-xs font-medium ">
                  {paymentPlan.price}
                </div>
              </button>
            ))}
            <Button
              colorScheme={"yellow"}
              extraStyles="font-bold leading-tight mt-2"
              onClick={onClick}
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default Paywall;
