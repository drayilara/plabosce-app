import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import CancelIcon from "../icons/CancelIcon";
import { Loader } from "lucide-react";

const Check = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const Button = ({ children, onClick, disabled = false, loading = false, variant = "primary", className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled || loading}
    className={`inline-flex items-center justify-center px-6 py-4 rounded-full font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-lime-400 ${
      variant === "ghost"
        ? "bg-transparent text-black hover:bg-gray-100 border-2 border-gray-300 hover:border-gray-400"
        : "bg-lime-400 text-black hover:bg-lime-500 disabled:bg-gray-400 disabled:text-gray-600"
    } ${className} ${(disabled || loading) ? "cursor-not-allowed" : ""}`}
  >
    {children}
    {loading && <Loader className="ml-2 h-4 w-4 animate-spin text-current" />}
  </button>
);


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
  setDiscountMessage,
  loading,
  validCode,
  validatingCoupon
}) => {
  return (
    <OnboardingLayout>
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md">
          <div className="w-full flex justify-end">
            <button
              onClick={handleCancel}
              className="mb-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <CancelIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-4">Choose your plan</h1>
            <p className="text-gray-600">
              Access to over 400+ PLAB 2 stations and 2 full mocks to ace your
              exam.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {paymentPlans.map((paymentPlan) => (
              <div
                key={paymentPlan.plan}
                onClick={() => handleSelect(paymentPlan)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selected.plan === paymentPlan.plan
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selected.plan === paymentPlan.plan
                          ? "border-blue-500 bg-blue-500"
                          : "border-gray-300"
                      }`}
                    >
                      {selected.plan === paymentPlan.plan && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium">{paymentPlan.plan}</h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">{paymentPlan.price}</span>
                    <span className="text-gray-500 text-sm ml-1">one-time</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Discount Code Section */}
          {!validCode && (
            <div className="mb-6">
              {!showCouponInput ? (
                <button
                  onClick={() => setShowCouponInput(true)}
                  className="text-lime-600 hover:text-lime-700 text-sm font-medium transition-colors"
                >
                  Have a discount code?
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        placeholder="Enter discount code"
                        className="w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent"
                      />
                    </div>
                    <button
                      onClick={validateCoupon}
                      disabled={!discountCode?.trim() || validatingCoupon}
                      className="px-4 py-2 bg-lime-400 text-black rounded-full hover:bg-lime-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
                    >
                      {validatingCoupon ? "..." : "Apply"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        setShowCouponInput(false);
                        setDiscountCode("");
                        setDiscountMessage("");
                      }}
                      className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
                    >
                      Cancel
                    </button>

                    {discountMessage && (
                      <div
                        className={`text-sm ${
                          discountMessage.includes("applied") ||
                          discountMessage.includes("valid")
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {discountMessage}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {validCode && (
            <div className="mb-6 text-center">
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                {discountMessage}
              </div>
            </div>
          )}


          <div className="space-y-3">
            <Button onClick={onClick} disabled={!selected} loading={loading} className="w-full">
              {loading ? "Redirecting to payments..." : "Continue to payment"}
            </Button>

            <Button disabled={false} variant="ghost" onClick={handleCancel} className="w-full">
              Skip payment for now
            </Button>
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
};


{/* <div
          className="flex w-full justify-end mt-6 cursor-pointer"
          onClick={handleCancel}
        >
          <CancelIcon />
        </div> */}

export default Paywall;
