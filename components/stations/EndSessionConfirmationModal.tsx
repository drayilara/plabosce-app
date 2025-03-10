import { motion } from "framer-motion";
import Button from "../shared/Button";

const EndSessionConfirmationModal = ({
  handleEndSession,
  handleNavigateBack,
  stationDisplay,
}) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: stationDisplay === "confirmation-modal" ? "0%" : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
      }}
      className="fixed inset-0 bg-white h-svh p-6 flex justify-center lg:items-center"
    >
      <div className="w-full max-w-3xl">
        <div className=" flex flex-col justify-start items-center gap-6">
          <h3 className="relative text-center justify-start text-[#0c0d00] text-[26px] font-bold ">
            End session?
          </h3>
          <div className="relative text-center justify-start text-[#767676] text-sm font-medium  leading-tight">
            Make sure you’re completely done before ending the session.
          </div>
        </div>

        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mt-8 mb-2 mx-auto"
          onClick={handleEndSession}
        >
          {"Confirm"}
        </Button>
        <Button
          colorScheme={"white"}
          extraStyles="font-bold leading-tight mb-4 mx-auto"
          onClick={handleNavigateBack}
        >
          {"Go Back"}
        </Button>
        <p className="relative text-center justify-start text-[#767676] text-xs font-medium  leading-none mb-4">
          All sessions are recorded to evaluate your progress.
        </p>
      </div>
    </motion.div>
  );
};

export default EndSessionConfirmationModal;
