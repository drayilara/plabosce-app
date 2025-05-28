import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import CancelIcon from "../icons/CancelIcon";
import Button from "../shared/Button";
import Check from "../icons/Check";


const Paywall = ({
  onClick,
  selected,
  handleSelect,
  paymentPlans,
  handleCancel,
  showCouponInput,
  discountCode,
  setDiscountCode,
  validateCoupon,
  setShowCouponInput,
  discountMessage,
  loading,
}) => {
  return (
    <OnboardingLayout>
      <div className="flex flex-col items-center  h-full px-6 pb-6">
        <div
          className="flex w-full justify-end mt-6 cursor-pointer"
          onClick={handleCancel}
        >
          <CancelIcon />
        </div>
        <div className="mt-[150px]">
          <h3 className="text-center text-[#0c0d00] text-[26px] font-bold mb-3">
            Choose your plan
          </h3>
          <p className="text-center text-[#767676] text-sm font-medium leading-tight mb-10">
            Access to over 400+ PLAB 2 stations and 2 full mocks to ace your
            exam.
          </p>
          <div className="w-full bg-[#f6f6f6] gap-2 p-2 flex flex-col items-center rounded-3xl">
            {/* {paymentPlans.map((paymentPlan, index) => (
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
              </button>
            ))} */}

             {paymentPlans.map((paymentPlan) => (
            <button
              className="h-11 p-3 bg-white rounded-2xl justify-between items-center flex w-full border border-gray-100 hover:border-gray-200 transition-colors"
              key={paymentPlan.plan}
              onClick={() => handleSelect(paymentPlan.plan)}
            >
            <div className="h-5 justify-start items-center gap-2 flex">
            <div
              className={`w-4 h-4 flex items-center justify-center ${
                selected === paymentPlan.plan
                  ? "bg-[#0627ee]"
                  : "border border-[#EFEFEF]"
                  } rounded-full`}
                >
                  {selected === paymentPlan.plan && <Check />}
                </div>
                <div className="text-[#0c0d00] text-sm font-bold leading-tight">
                  {paymentPlan.plan}
                </div>
              </div>
              <div className="text-[#0c0d00] text-sm font-semibold">
                {paymentPlan.price} one-time
              </div>
            </button>
          ))}

            <Button
              colorScheme={"yellow"}
              extraStyles="font-bold leading-tight mt-2"
              onClick={onClick}
              loading={loading}
            >
              Continue to payment
            </Button>
            <Button
              colorScheme={"white"}
              extraStyles="font-bold leading-tight mt-2"
              onClick={handleCancel}
            >
              Skip payment for now
            </Button>
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default Paywall;
