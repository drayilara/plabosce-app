import { motion } from "framer-motion";
import Button from "../shared/Button";

const EndSessionConfirmationModal = ({
  handleEndSession,
  handleResumeStation,
  handleRestartStation,
  view,
  loadingResult,
}) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: view === "confirmation-modal" ? "0%" : "100%",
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
            End session
          </h3>
          <div className="relative text-center justify-start text-[#767676] text-sm font-medium  leading-tight">
            Your microphone is on mute and time is temporarily paused. They resume automatically when you click on "resume station".
          </div>
        </div>

        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mt-8 mb-2 mx-auto"
          onClick={handleEndSession}
          loading={loadingResult}
        >
          {loadingResult ? "Loading your result" : "Confirm and get your result"}
        </Button>

        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mb-4 mx-auto"
          onClick={handleResumeStation}
        >
          {"Go Back and resume station"}
        </Button>

        <Button
          colorScheme={"white"}
          extraStyles="font-bold leading-tight mb-4 mx-auto"
          onClick={handleRestartStation}
        >
          {"Restart station"}
        </Button>
        <p className="relative text-center justify-start text-[#767676] text-xs font-medium  leading-none mb-4">
          All sessions are recorded to evaluate your progress.
        </p>
      </div>
    </motion.div>
  );
};

export default EndSessionConfirmationModal;
