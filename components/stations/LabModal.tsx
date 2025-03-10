import Button from "../shared/Button";
import { motion } from "framer-motion";

const LabModal = ({ stationDisplay, handleCloseModal }) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y:
          stationDisplay === "physical" || stationDisplay === "lab"
            ? "0%"
            : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
      }}
      className="fixed inset-0 bg-white h-svh p-6 flex justify-center lg:items-center "
    >
      <div className="w-full max-w-3xl">
        <div className=" flex flex-col justify-start items-center gap-6">
          <h3 className="relative text-center justify-start text-[#0c0d00] text-[26px] font-bold ">
            Physical findings
          </h3>
          <div className="relative text-center justify-start text-[#767676] text-sm font-medium  leading-tight">
            These are the results obtained from the patient after a physical
            test.
          </div>
        </div>
        {stationDisplay === "physical" ? (
          <div className="flex items-center gap-3 mt-8">
            <FindingsValue value="120bpm" />
            <FindingsValue value="90/60mmhg" />
          </div>
        ) : stationDisplay === "lab" ? (
          <div className="flex items-center mt-8">
            <FindingsValue value="↑ CK-MB (Creatine Kinase-MB)" />
          </div>
        ) : null}
        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight my-8 mx-auto"
          onClick={handleCloseModal}
        >
          {"Close"}
        </Button>
      </div>
    </motion.div>
  );
};

export default LabModal;

const FindingsValue = ({ value }) => {
  return (
    <div className=" w-full h-[65px] p-3  rounded-2xl border border-[#eeeeee] flex flex-col gap-1 justify-center ">
      {/* <span className="relative justify-start text-[#767676] text-xs font-bold leading-none">
        {marker}
      </span> */}
      <span className="relative justify-start text-[#0c0d00] text-sm font-medium leading-tight">
        {value}
      </span>
    </div>
  );
};
