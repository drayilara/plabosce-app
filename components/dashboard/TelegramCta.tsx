import Link from "next/link";
import { CancelIconWithBorder } from "../icons/CancelIcon";

const TelegramCta = ({ user, closeTelegram, joinChannel }) => {
  return (
    <div className="flex flex-col">
      <div className="px-3 pt-3 pb-6 flex  flex-col justify-center items-center gap-4 bg-white rounded-t-2xl relative">
        <button onClick={closeTelegram} className="absolute right-3 top-3">
          <CancelIconWithBorder />
        </button>
        <div className="flex justify-center w-full ">
          <div className="flex justify-center items-center w-[42px] h-[42px] relative">
            <Telegram />
            {user?.user_metadata?.avatar_url ? (
              <div className="w-[42px] h-[42px] rounded-full overflow-hidden absolute left-[15px]">
                <img
                  className="w-full h-full object-cover"
                  src={
                    user?.user_metadata?.avatar_url ||
                    "https://placehold.co/42x42"
                  }
                  alt="Profile"
                />
              </div>
            ) : (
              <div className="w-[42px] h-[42px] rounded-full overflow-hidden bg-[#E5E5E5]"></div>
            )}
          </div>
        </div>
        <div className="flex flex-col  gap-2">
          <h5 className="text-center text-[#0c0d00] text-base font-bold ">
            Join us on Telelgram
          </h5>
          <p className="text-center text-[#767676] text-xs font-medium  ">
            Join our active community to get engagements, ask questions and
            learn with peers.
          </p>
        </div>
      </div>
      <Link
        href="https://chat.whatsapp.com/IviSwgssRpGJEEsGsrfDaR"
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-3.5 bg-[#dafc08]   text-center text-[#0c0d00] text-xs font-bold rounded-b-2xl"
        onClick={joinChannel}
      >
        Join channel
      </Link>
    </div>
  );
};

export default TelegramCta;

const Telegram = () => (
  <svg
    width="49"
    height="48"
    viewBox="0 0 49 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute right-[13px] "
  >
    <path
      d="M24.5 45C36.098 45 45.5 35.598 45.5 24C45.5 12.402 36.098 3 24.5 3C12.902 3 3.5 12.402 3.5 24C3.5 35.598 12.902 45 24.5 45Z"
      fill="url(#paint0_linear_719_1603)"
    />
    <path
      d="M34.9799 15.3132C35.1668 14.105 34.0181 13.1513 32.9438 13.623L11.5472 23.0172C10.7768 23.3554 10.8332 24.5224 11.6322 24.7768L16.0446 26.182C16.8869 26.4502 17.7987 26.3115 18.5342 25.8034L28.4825 18.9304C28.7825 18.7231 29.1095 19.1497 28.8531 19.4139L21.6921 26.7969C20.9975 27.5131 21.1353 28.7268 21.971 29.2507L29.9885 34.2785C30.8877 34.8423 32.0445 34.2759 32.2127 33.1891L34.9799 15.3132Z"
      fill="white"
    />
    <defs>
      <linearGradient
        id="paint0_linear_719_1603"
        x1="24.5"
        y1="3"
        x2="24.5"
        y2="45"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#37BBFE" />
        <stop offset="1" stopColor="#007DBB" />
      </linearGradient>
    </defs>
  </svg>
);
