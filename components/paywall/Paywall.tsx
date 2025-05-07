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
                  {discountMessage === "success"
                    ? "£" + Number(paymentPlan.price.slice(1)) / 2
                    : paymentPlan.price}
                </div>
              </button>
            ))}
            {/* Apply Coupon Section */}
            {/* Apply Coupon Section - hide for 1 Month Access */}
            {selected !== "1 Month Access" && ( 
              <div className="mt-2 w-full text-[#0c0d00] ">
                {showCouponInput ? (
                  <div className="w-full ">
                    <p className="text-center font-medium mb-2">
                      Apply coupon code
                    </p>
                    <div className="flex gap-3 w-full justify-center">
                      <input
                        type="text"
                        placeholder="Enter coupon code"
                        value={discountCode || ""}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        className=" p-2 rounded  outline-none placeholder:text-sm"
                      />
                      <button
                        onClick={validateCoupon}
                        className="bg-elements-accent  h-[42px] text-sm font-bold px-2 rounded "
                      >
                        Apply
                      </button>
                    </div>
                    {discountMessage && (
                      <p
                        className={`${
                          discountMessage === "error" && "text-red-500"
                        } ${
                          discountMessage === "success" && "text-green-600"
                        } text-center mt-1 text-xs`}
                      >
                        {discountMessage === "error" &&
                          "The coupon code entered is not valid."}
                        {discountMessage === "success" &&
                          "50% off Coupon Applied."}
                      </p>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => setShowCouponInput(true)}
                    className="text-[#0c0d00] text-sm font-bold leading-tight underline flex mx-auto"
                  >
                    Apply Coupon
                  </button>
                )}
              </div>
            )}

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
