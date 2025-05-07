import Link from "next/link";
import { Star } from "../icons/Star";

const Pricing = () => {
  return (
    <div id="pricing" className="w-full max-xl:px-3">
      <div className="max-w-5xl w-full mx-auto lg:px-64 pt-16 md:pb-32 pb-16 flex flex-col  items-center mb:gap-32 gap-16 ">
        <div className="flex flex-col  items-center gap-[18px]">
          <h5 className="text-center  text-[#0c0d00] text-5xl font-bold leading-[72px]">
            Pricing
          </h5>
          <p className="text-center  text-[#0c0d00] text-base font-medium  leading-snug">
            Pick what plan works for you and let’s get started. Cancel anytime
          </p>
        </div>
      </div>
      <div className="max-w-5xl w-full mx-auto grid gap-4 max-lg:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <PricingCard
          title="FREE"
          price="0"
          description="Get a 3 days sneak peek of the platform."
        />
        <PricingCard
          title="1 MONTH ACCESS"
          price="30"
          description="Exam is very close? This is a great option to save money."
        />
        <PricingCard
          price="80"
          title="3 MONTHS ACCESS"
          description="Fast-track your readiness with structured, focused practice."
        />
        <RecommendedCard />
      </div>
    </div>
  );
};

export default Pricing;

const PricingCard = ({ price, description, title }) => (
  <div className=" p-6 bg-[#f6f6f6] rounded-[32px] flex flex-col justify-between ">
    <div className=" flex flex-col   gap-3">
      <span className="  text-[#767676] text-sm font-bold  tracking-wide">
        {title}
      </span>
      <div className="font-bold text-[#0c0d00] flex items-end">
        <span className="text-xl">£</span>
        <h4 className="text-4xl">{price}</h4>
      </div>
      <p className="  text-[#0c0d00] text-base font-medium  leading-normal">
        {description}
      </p>
    </div>
    <Link
      href={"/auth/login"}
      className="flex justify-center items-center mt-[64px] px-8 py-4 bg-white rounded-[100px] outline outline-1 outline-offset-[-1px] outline-[#eeeeee] w-full text-[#0c0d00] font-bold  leading-snug"
    >
      Continue
    </Link>
  </div>
);

const RecommendedCard = () => (
  <div className="relative">
    <div className=" top-[-40px] mb-[-20px] lg:absolute w-full">
      <div className="h-[64px] pt-2 bg-[#f6f6f6]  rounded-t-[32px] ">
        <div className="flex items-center justify-center gap-[10px]">
          <Star fill="#0c0d00" />
          <span className=" text-[#0c0d00] text-sm font-semibold leading-tight">
            Recommended Plan
          </span>
        </div>
      </div>
    </div>
    <div className="p-6 rounded-[32px] flex flex-col justify-between text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0627EE] to-[#193AFF]"></div>
      <div
        className="absolute inset-0 bg-[url('/assets/pricebg.png')] bg-cover bg-center opacity-15"
        style={{ backgroundBlendMode: "overlay" }}
      ></div>
      <div className="relative z-10 flex flex-col gap-3">
        <span className="text-sm font-bold tracking-wide">6 MONTHS ACCESS</span>
        <div className="font-bold flex items-end">
          <span className="text-xl">£</span>
          <h4 className="text-4xl">120</h4>
        </div>
        <p className="text-base font-medium leading-normal">
          Build confidence, perfect your skills, and master every station!
        </p>
      </div>
      <Link
        href={"/auth/login"}
        className="flex justify-center items-center relative z-10 mt-[64px] px-8 py-4 rounded-[100px] bg-[#dafc08] w-full text-[#0c0d00] font-bold leading-snug"
      >
        Continue
      </Link>
    </div>
  </div>
);
