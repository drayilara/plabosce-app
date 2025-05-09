"use client";

import { useRouter } from "next/navigation";
import { Star } from "../icons/Star";

import Navbar from "./Navbar";

const Hero = () => {
  const router = useRouter();

  return (
    <div className="bg-brand-pry relative max-sm:pb-10 bg-[url('/assets/Herobg.svg')] bg-cover bg-center">
      <div className="w-full  flex flex-col items-center  overflow-hidden relative ">
        <div
          className="absolute inset-0 bg-[url('/assets/pricebg.png')] bg-cover bg-center opacity-15"
          style={{ backgroundBlendMode: "overlay" }}
        ></div>

        <Navbar />

        <div className=" w-full max-sm:px-3 sm:py-16 py-10 flex flex-col justify-center items-center gap-8 text-white max-w-[928px]">
          <div className="px-3 py-1 bg-white bg-opacity-0 rounded-[100px] outline outline-1 outline-offset-[-1px] outline-white outline-opacity-20 backdrop-blur-[22px] flex justify-center items-center gap-2.5 overflow-hidden">
            <Star />
            <span className="text-center  text-sm max-sm:text-xs font-medium  leading-tight">
              New modules now available.
            </span>
            <div className="w-0.5 h-3.5 bg-white bg-opacity-20 rounded-[100px]" />
            <div className="flex items-center gap-1">
              <span className="text-center text-sm max-sm:text-xs font-bold  underline leading-tight">
                Explore
              </span>
              <UpRight />
            </div>
          </div>
          <h1 className=" text-center  text-[106px] max-sm:text-[50px] font-bold  leading-[116.60px] max-sm:leading-[60px]">
            PASS PLAB 2 WITH CONFIDENCE
          </h1>
          <p className="max-w-[588px] text-center   font-medium max-sm:text-sm leading-snug z-50">
            Practice real-life OSCE stations, get instant AI-driven feedback,
            and track your progress — all in one powerful simulator.
          </p>
          <button
            onClick={() => router.push("/auth/login")}
            className="z-10 px-8 py-4 bg-[#dafc08] text-[#0c0d00] font-bold  leading-snug rounded-[100px]"
          >
            Get started
          </button>
        </div>
      </div>
      <img
        src="/assets/vectorleft.svg"
        className="absolute top-0 left-[-300px] opacity-80 max-lg:opacity-50 max-sm:hidden"
      />
      <img
        src="/assets/vectorright.svg"
        className="absolute top-0 right-0 opacity-80 max-lg:opacity-50 max-sm:hidden"
      />
      <div>
        <div className="w-full">
          <div className="sm:px-8 px-2 py-3  bg-white  rounded-t-[100px] flex justify-center items-center sm:gap-6 gap-4 max-w-[450px]  mx-auto">
            <div className="flex  items-center gap-2 text-center">
              <Material />
              <span className="  text-[#0c0d00] max-sm:text-xs font-medium  leading-snug">
                Guidelines driven
              </span>
            </div>
            <div className="w-0.5 h-3.5 bg-[#eeeeee] rounded-[100px]" />
            <div className="flex  items-center gap-2">
              <Zap />
              <span className=" text-[#0c0d00] max-sm:text-xs font-medium  leading-snug">
                Powerful simulation
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

const UpRight = () => (
  <svg
    width="18"
    height="19"
    viewBox="0 0 18 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.22656 14.564L13.7725 5.01805M13.7725 5.01805H8.46948M13.7725 5.01805L13.7722 10.3214"
      stroke="#FEFFF5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Material = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3 6C3 4.13604 4.51104 2.625 6.375 2.625H13.875C14.4963 2.625 15 3.12868 15 3.75V15C15 15.4142 14.6642 15.75 14.25 15.75H5.625C4.30257 15.75 3.20854 14.7721 3.02658 13.5H3V6ZM13.875 11.625H5.625C4.79657 11.625 4.125 12.2966 4.125 13.125C4.125 13.9534 4.79657 14.625 5.625 14.625H13.875V11.625ZM6.1875 6C6.1875 5.68934 6.43934 5.4375 6.75 5.4375H12C12.3107 5.4375 12.5625 5.68934 12.5625 6C12.5625 6.31066 12.3107 6.5625 12 6.5625H6.75C6.43934 6.5625 6.1875 6.31066 6.1875 6ZM6.75 7.6875C6.43934 7.6875 6.1875 7.93934 6.1875 8.25C6.1875 8.56066 6.43934 8.8125 6.75 8.8125H10.5C10.8107 8.8125 11.0625 8.56066 11.0625 8.25C11.0625 7.93934 10.8107 7.6875 10.5 7.6875H6.75Z"
      fill="#0627EE"
    />
  </svg>
);

const Zap = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.25214 7.43577L6.54875 4.32849C8.03327 2.31996 8.77553 1.31569 9.46805 1.52791C10.1606 1.74013 10.1606 2.97187 10.1606 5.43534V5.66761C10.1606 6.55614 10.1606 7.0004 10.4445 7.27906L10.4595 7.29349C10.7495 7.56627 11.2119 7.56627 12.1367 7.56627C13.8008 7.56627 14.6329 7.56627 14.9141 8.07098C14.9188 8.07934 14.9233 8.08776 14.9277 8.09625C15.1932 8.60877 14.7114 9.2606 13.7478 10.5643L11.4512 13.6715C9.96668 15.68 9.2244 16.6843 8.53188 16.4721C7.83936 16.2599 7.83938 15.0281 7.83941 12.5646L7.83942 12.3324C7.83943 11.4439 7.83944 10.9996 7.55553 10.721L7.54051 10.7065C7.25048 10.4338 6.78809 10.4338 5.86331 10.4338C4.19916 10.4338 3.36709 10.4338 3.08587 9.92905C3.08122 9.92069 3.07669 9.91227 3.07229 9.90378C2.80683 9.39126 3.2886 8.73943 4.25214 7.43577Z"
      fill="#0627EE"
    />
  </svg>
);
