import { motion } from "framer-motion";
import Button from "../shared/Button";
import Slider from "../shared/Slider";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const SetTargetModal = ({
  settingsDisplay,
  weeklyTargets,
  selected,
  handleSelectedWeeklyTarget,
  handleSetTarget,
  closeModal,
}) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: settingsDisplay === "setTarget" ? "0%" : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
      }}
      className="fixed inset-0 bg-white h-svh p-6 flex justify-center lg:items-center"
    >
      <div className="w-full max-w-3xl flex flex-col gap-8">
        <div className=" flex flex-col justify-start items-center gap-6">
          <section className="flex justify-between items-center max-w-md w-full mx-auto">
            <div className="w-9 h-9"></div>
            <h3 className="text-[#0c0d00] text-[26px] font-bold">
              {" "}
              Set target
            </h3>
            <button onClick={closeModal}>
              <CancelIconWithBorder />
            </button>
          </section>
          <div className="relative text-center justify-start text-[#767676] text-sm font-medium  leading-tight">
            Set a weekly goal for the number of stations to practice with.
          </div>
        </div>
        <div className="sm:mx-auto">
          <Slider
            options={weeklyTargets}
            selected={selected}
            onClick={handleSelectedWeeklyTarget}
            className="px-0"
          />
        </div>
        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mb-2 mx-auto"
          onClick={handleSetTarget}
        >
          {"Set"}
        </Button>
      </div>
    </motion.div>
  );
};

export default SetTargetModal;
