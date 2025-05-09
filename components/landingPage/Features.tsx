import { useRouter } from "next/navigation";

const Items = [
  {
    title: "Life-like, real time patient simulation",
    description:
      "Step into realistic OSCE scenarios, interact with virtual patients, and get instant feedback.",
    img: "/assets/Image1.svg",
  },
  {
    title: "Get real-world diagnostic insights, just like the examn",
    description:
      "Experience authentic exam-style diagnostics, sharpen your clinical judgment and build your confidence.",
    img: "/assets/Image2.svg",
  },
  {
    title: "Realistic mocks",
    description:
      "Simulate the real PLAB 2 exam with lifelike mock stations, timed scenarios, and feedback so you’re fully prepared when it matters most!",
    img: "/assets/Image3.svg",
  },
  {
    title: "Insightful Analysis, Smarter Progress",
    description:
      "Get detailed performance breakdowns from every assessment, pinpoint your strengths, and target areas for improvement.",
    img: "/assets/Image5.svg",
  },
  {
    title: "Powerful dashboard",
    description:
      "Stay on top of your PLAB 2 prep with a dynamic dashboard that tracks your progress, highlights key insights, and helps you focus on what matters most.",
    img: "/assets/Image4.svg",
  },
];
const Features = () => {
  return (
    <div
      id="features"
      className="w-full md:mt-[124px] mt-16 py-0 px-3 md:p-[64px] flex flex-col gap-[108px] max-md:gap-[54px]"
    >
      {Items.map(({ title, description, img }, idx) => (
        <FeatureCard
          key={idx}
          title={title}
          description={description}
          img={img}
        />
      ))}
    </div>
  );
};

export default Features;

const FeatureCard = ({ title, description, img }) => {
  const router = useRouter();
  return (
    <div className="max-w-5xl mx-auto w-full flex justify-between items-center md:even:flex-row-reverse max-md:flex-col max-[950px]:gap-10 max-md:justify-center max-md:text-center ">
      <div>
        <img src={img} className="md:min-w-[400px] md:min-h-[400px]" />
      </div>
      <div className="md:max-w-[406px] flex flex-col justify-center gap-8  ">
        <h2 className=" text-[#0c0d00] text-[32px] font-bold  leading-9">
          {title}
        </h2>
        <p className="  text-[#0c0d00] text-base font-medium  leading-normal">
          {description}
        </p>
        <div className="w-full">
          <button
            onClick={() => router.push("/auth/login")}
            className="mx-auto px-8 py-4 bg-white rounded-[100px] outline outline-1 outline-offset-[-1px] outline-[#eeeeee] text-[#0c0d00]  font-bold  leading-snug w-[153px]"
          >
            Get started
          </button>
        </div>
      </div>
    </div>
  );
};
