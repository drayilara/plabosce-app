import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../shared/Button";
import { CancelIconWithBorder } from "../icons/CancelIcon";
import { Minus, Plus } from "lucide-react";

const TimerModal = ({
  settingsDisplay,
  closeTimerModal,
  decreaseTime,
  timer,
  MIN_TIME,
  formatTime,
  MAX_TIME,
  increaseTime,
  handleSetTimer,
}) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: settingsDisplay === "timermodal" ? "0%" : "100%",
      }}
      exit={{ y: "100%" }}
      transition={{ y: { type: "spring", stiffness: 100, damping: 15 } }}
      className="fixed inset-0 bg-white h-svh p-6 flex justify-center lg:items-center"
    >
      <div className="w-full max-w-3xl flex flex-col gap-8">
        <div className="flex flex-col items-center gap-6">
          <section className="flex justify-between items-center mb-4 max-w-md w-full mx-auto">
            <div className="w-9 h-9"></div>
            <h3 className="text-[#0c0d00] text-xl font-bold">Timer</h3>
            <button onClick={closeTimerModal}>
              <CancelIconWithBorder />
            </button>
          </section>
          <p className="relative text-center text-[#767676] text-sm font-medium leading-tight">
            Select what timing is convenient for you. This will reflect on all
            stations.
          </p>
        </div>
        <section className="flex flex-col items-center">
          <div className="flex justify-center items-center gap-6">
            <button
              className="w-8 h-8 rounded-full border border-[#eeeeee] flex items-center justify-center"
              onClick={decreaseTime}
              disabled={timer === MIN_TIME}
            >
              <Minus
                size={18}
                color={timer === MIN_TIME ? "#cccccc" : "#0c0d00"}
              />
            </button>
            <div className="flex justify-center items-center gap-1 font-['Oswald'] text-[#0c0d00] text-center text-[32px] font-bold">
              <span>{formatTime(timer)}</span>
            </div>
            <button
              className="w-8 h-8 rounded-full border border-[#eeeeee] flex items-center justify-center"
              onClick={increaseTime}
              disabled={timer === MAX_TIME}
            >
              <Plus
                size={18}
                color={timer === MAX_TIME ? "#cccccc" : "#0c0d00"}
              />
            </button>
          </div>
          <span className="mt-3 text-center text-[#a2a2a2] text-xs font-medium">
            Min. {formatTime(MIN_TIME)}, Max. {formatTime(MAX_TIME)}
          </span>
        </section>
        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mx-auto"
          onClick={handleSetTimer}
        >
          {"Set"}
        </Button>
      </div>
    </motion.div>
  );
};

export default TimerModal;
