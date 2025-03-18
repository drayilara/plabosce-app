import { motion } from "framer-motion";
import Button from "../shared/Button";

const LogOutModal = ({ settingsDisplay, closeLogoutModal, handleLogout }) => {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{
        y: settingsDisplay === "logout" ? "0%" : "100%",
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
            Logout from Plabosce?
          </h3>
          <div className="relative text-center justify-start text-[#767676] text-sm font-medium  leading-tight">
            Do you really want to logout? You can take a break instead.
          </div>
        </div>
        <Button
          colorScheme={"red"}
          extraStyles="font-bold leading-tight mt-8 mb-2 mx-auto"
          onClick={handleLogout}
        >
          {"Logout"}
        </Button>
        <Button
          colorScheme={"white"}
          extraStyles="font-bold leading-tight mb-4 mx-auto"
          onClick={closeLogoutModal}
        >
          {"Cancel"}
        </Button>
      </div>
    </motion.div>
  );
};

export default LogOutModal;
