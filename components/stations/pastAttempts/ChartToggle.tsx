import { motion } from "framer-motion";

const ChartToggle = ({ active, setActive }) => {

  console.log("mode: ", active)
  return (
    <div className="mt-6 w-full flex justify-center">
      <div className="border-[#eeeeee] rounded-lg border ">
        <div className="relative bg-[#f6f6f6] border-[#f6f6f6] rounded-lg border-4   inline-flex gap-1 text-[10px] font-medium leading-[14px]">
          {/* Animated Background */}
          <motion.div
            className="absolute top-0 bottom-0 left-0 w-1/2 bg-white rounded-md "
            animate={{ x: active === "week" ? 0 : "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          />

          {/* Week Button */}
          <button
            className="relative px-4 py-1 rounded flex justify-center items-center w-14 text-[#0c0d00] z-10"
            onClick={() => setActive("week")}
          >
            Week
          </button>

          {/* Month Button */}
          <button
            className="relative px-4 py-1 rounded flex justify-center items-center w-14 text-[#767676] z-10"
            onClick={() => setActive("month")}
          >
            Month
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChartToggle;
