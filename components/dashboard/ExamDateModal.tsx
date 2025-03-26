import { motion } from "framer-motion";
import CustomDatePicker from "../shared/CustomDatePicker";

const ExamDateModal = ({
  selectedDate,
  closeDatePicker,
  handleSelect,
  display,
  loading = false,
  disabled = false,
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
      className="flex items-center justify-center"
    >
      <CustomDatePicker
        selectedDate={selectedDate}
        closeDatePicker={closeDatePicker}
        isOpen={true}
        handleSelect={handleSelect}
        loading={loading}
        disabled={disabled}
      />
    </motion.div>
  );
};

export default ExamDateModal;
