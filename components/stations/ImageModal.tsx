import React from "react";
import { DefaultCancelIcon } from "../icons/CancelIcon";
import { motion } from "framer-motion";

const ImageModal = ({ image, handleCancel, stationDisplay }) => {
  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{
        y: stationDisplay === "image" ? "0%" : "100%",
        opacity: stationDisplay === "image" ? 1 : 0,
      }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{
        y: { type: "spring", stiffness: 100, damping: 15 },
        opacity: { delay: 0.1 },
      }}
      className="bg-black h-svh flex flex-col items-center fixed inset-0 overflow-hidden"
    >
      <div className="p-6 mb-4 justify-end flex self-end">
        <button onClick={handleCancel}>
          <DefaultCancelIcon />
        </button>
      </div>

      {/* Image Container */}
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden max-w-3xl">
        <img src={image} alt="img" className="w-full h-full object-contain" />
      </div>
    </motion.div>
  );
};

export default ImageModal;
