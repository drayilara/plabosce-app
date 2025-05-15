import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { FullLogoSmall } from "../shared/Logo";
import { useRouter } from "next/navigation";
const Navbar = () => {
  const nav = ["Features", "Pricing", "Contact"];
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const onClickItem = (item: string) => {
  setIsOpen(false);
  router.push(`/#${item.toLowerCase()}`); 
};

  return (
    <>
      <div className="py-8 flex justify-center relative z-10 group max-sm:hidden">
        <nav className="pl-6 pr-3 py-3 bg-white rounded-[100px] flex justify-between items-center md:w-[656px] max-md:gap-4  ">
          <div className="relative">
            <FullLogoSmall />
          </div>
          <div className="flex flex justify-center items-start gap-6">
            {nav.map((item, idx) => (
              <a
                key={idx}
                onClick={() => onClickItem(item)}
                className=" text-center text-[#0c0d00] text-sm font-medium leading-tight"
              >
                {item}
              </a>
            ))}
          </div>
          <button
            onClick={() => router.push("/auth/login")}
            className="w-[116px] px-[9.67px] py-[12.90px] bg-[#dafc08] rounded-[80.60px] flex justify-center items-center text-[#0c0d00] text-sm font-bold leading-tight"
          >
            Get started
          </button>
        </nav>
      </div>

      {/*mobile nav */}
      <div className="py-6 flex justify-between items-center px-6 bg-white w-full relative sm:hidden">
        <button
          onClick={() => setIsOpen(true)}
          className={isOpen ? "opacity-0" : "z-50"}
        >
          <Menu size={24} color="#0627ee" />
        </button>
        <FullLogoSmall />
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-[100]"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Animated Side Menu */}
        {isOpen && (
          <motion.div
            initial={{ x: -250, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -250, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-[80%] max-w-[320px] h-screen bg-white shadow-lg flex flex-col items-start p-6 gap-6 z-[100] text-[#0c0d00]"
          >
            {/* Close Button Inside Menu */}
            <button
              onClick={() => setIsOpen(false)}
              className="self-end border border-[#0627ee] rounded-full"
            >
              <X size={24} color="#0627ee" />
            </button>

            {/* Navigation Links */}
            {nav.map((item, index) => (
              <a
                href={`#${item.toLowerCase()}`}
                key={index}
                className=" font-bold "
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => router.push("/auth/login")}
              className="w-full px-[9.67px] py-[12.90px] bg-[#dafc08] rounded-[80.60px] flex justify-center items-center  text-sm font-bold leading-tight"
            >
              Get started
            </button>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default Navbar;
