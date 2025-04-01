import Link from "next/link";

const CTA = () => {
  return (
    <div className=" w-full pt-16 pb-32 bg-white flex flex-col  items-center gap-12 overflow-hidden">
      <h3 className="md:w-[588px] text-center  text-[#0c0d00] text-5xl font-bold leading-[52.80px]">
        Plan, prepare and pass your PLAB2 exam
      </h3>
      <Link
        href={"/auth/login"}
        className="flex justify-center items-center px-8 py-4 bg-[#dafc08] text-[#0c0d00] font-bold rounded-[100px]"
      >
        Try Plabosce
      </Link>
    </div>
  );
};

export default CTA;
