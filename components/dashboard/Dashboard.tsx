import DashboardLayout from "@/layouts/DashboardLayout";
import CountDown from "./CountDown";
import WeeklyStreaks from "./WeeklyStreaks";
import PerformanceChart from "../stations/pastAttempts/Chart";
import ChartToggle from "../stations/pastAttempts/ChartToggle";
import CompletedStation from "./CompletedStation";
import WhatsappCta from "./WhatsappCta";
import Logo from "@/components/icons/Logo";
import {getDisplayName} from "@/lib/getDisplayName";

const Dashboard = ({
  user,
  field,
  timeLeft,
  openDateModal,
  isTodayExamDate,
  chartData,
  mode,
  setMode,
  completedStations,
  totalStations,
  closeWhatsapp,
  showWhatsapp,
  joinChannel,
}) => {
  const displayName = getDisplayName(user);

  return (
    <div className="w-full">
      <div className="w-full bg-white">
        <div className="max-xl:px-4 py-6  flex flex-col  gap-6 w-full max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-2">
                {user?.user_metadata?.avatar_url ? (
                  <div className="w-[42px] h-[42px] rounded-full overflow-hidden">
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
                <Logo />
          </div>

          <h2 className=" text-[#0c0d00] text-[26px] font-bold break-all">
            Hello {displayName},
          </h2>
        </div>
      </div>
      <div className="w-full max-w-[700px] mx-auto pt-6 pb-[46px] max-xl:px-4 flex flex-col gap-6 ">
        <CountDown
          timeLeft={timeLeft}
          openDateModal={openDateModal}
          examDate={field?.exam_date}
          isTodayExamDate={isTodayExamDate}
        />
        {/* <WeeklyStreaks
            weeklyGoal={field?.weekly_practice_target?.title}
            emoji={field?.weekly_practice_target?.emoji}
          /> */}
        <div className="max-w-[700px] mx-auto bg-white w-full rounded-2xl overflow-hidden p-3 flex flex-col">
          <span className=" text-center  text-[#767676] text-[10px] font-medium  leading-[14px] mb-1">
            Your Performance
          </span>
          <span className=" text-center  text-[#0c0d00] text-xs font-bold leading-none mb-8">
            This Week
          </span>
          {mode === "week" && <PerformanceChart data={chartData} />}
          {mode === "month" && <PerformanceChart data={chartData} />}
          <ChartToggle active={mode} setActive={setMode} />
        </div>
        <CompletedStation
          completedStations={completedStations}
          totalStations={totalStations}
        />
        {showWhatsapp && (
          <WhatsappCta
            user={user}
            closeWhatsapp={closeWhatsapp}
            joinChannel={joinChannel}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
