import { motion } from "framer-motion";
import CustomDatePicker from "../shared/CustomDatePicker";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const ExamDateModal = ({
  selectedDate,
  closeDatePicker,
  handleSelect,
  display,
  loading = false,
  disabled = false,
  closeDateModal,
}) => {
  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{
        y: display === "date-modal" ? "0%" : "100%",
        opacity: display === "date-modal" ? 1 : 0,
      }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
        opacity: { delay: 0.1 },
      }}
      className="w-full bg-white h-full min-h-[565px] relative "
    >
      <button className="absolute top-7 right-6 z-10" onClick={closeDateModal}>
        <CancelIconWithBorder />
      </button>
      <div className="max-w-md p-6 mx-auto">
        <CustomDatePicker
          selectedDate={selectedDate}
          closeDatePicker={closeDatePicker}
          isOpen={true}
          handleSelect={handleSelect}
          loading={loading}
          disabled={disabled}
        />
      </div>
    </motion.div>
  );
};

export default ExamDateModal;
