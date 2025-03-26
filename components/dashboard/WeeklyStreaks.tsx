import InfoIcon from "../icons/InfoIcon";

const WeeklyStreaks = ({ weeklyGoal, emoji }) => {
  const weeklyTarget = {
    weekStart: "2025-03-29",
    days: [
      { date: "2025-03-29", completed: true }, // MO
      { date: "2025-03-30", completed: true }, // TU
      { date: "2025-03-31", completed: true }, // WE
      { date: "2025-04-01", completed: true }, // TH
      { date: "2025-04-02", completed: true }, // FR
      { date: "2025-04-03", completed: false }, // SA
      { date: "2025-04-04", completed: false }, // SU
    ],
  };

  const generateFullWeek = (weeklyTarget) => {
    const startDate = new Date(weeklyTarget.days[0].date);

    let fullWeek = [];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);

      const formattedDate = currentDate.toISOString().split("T")[0];

      // Find if this date already exists in the given weeklyTarget
      const existingDay = weeklyTarget.days.find(
        (day) => day.date === formattedDate
      );

      fullWeek.push({
        date: formattedDate,
        completed: existingDay ? existingDay.completed : false, // Default to false if missing
      });
    }

    return {
      weekStart: fullWeek[0].date,
      days: fullWeek,
    };
  };

  const fullWeeklyTarget = generateFullWeek(weeklyTarget);

  const getStreakMessage = (weeklyTarget) => {
    const { days } = weeklyTarget;

    let streakCount = 0;
    let totalCompleted = 0;
    let missedDays = 0;
    let isBroken = false;

    for (const day of days) {
      if (day.completed) {
        totalCompleted++;
        if (!isBroken) {
          streakCount++; // Keep counting streak if no missed day yet
        }
      } else {
        isBroken = true; // Streak is broken at the first missed day
        missedDays++;
      }
    }

    // Generate the right message
    if (streakCount > 0 && !isBroken) {
      return { message: "amazing streak", daysLeft: 7 - totalCompleted };
    } else if (streakCount > 0 && isBroken) {
      return { message: "streak broken", completed: totalCompleted };
    } else {
      return { message: "not started" };
    }
  };

  const streak = getStreakMessage(weeklyTarget);

  return (
    <div className=" bg-white p-3 rounded-2xl">
      <div className="text-center  text-[#767676] text-[10px] font-medium  leading-[14px] mb-1">
        Weekly Target
      </div>
      <div className=" text-center text-[#0c0d00] text-sm font-bold  leading-tight mb-6">
        {weeklyGoal} {emoji}
      </div>

      {/* Weekdays */}
      <div className="flex justify-between mt-2">
        {fullWeeklyTarget.days.map((day, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="text-[#767676] text-[10px] font-bold leading-[14px]">
              {new Date(day.date)
                .toLocaleDateString("en-US", { weekday: "short" })
                .toUpperCase()}
            </span>
            <div
              className={`mt-1.5 w-7 h-7  rounded-[87.50px] flex items-center justify-center  font-bold  leading-tight text-center  text-xs
                ${
                  day.completed
                    ? "bg-[#0627ee] text-[#dafc08] "
                    : "bg-[#f6f6f6] text-[#0c0d00]"
                }`}
            >
              {new Date(day.date).getDate()}
            </div>
          </div>
        ))}
      </div>

      {/* Streak Info */}
      <div className="mt-4 text-center text-sm">
        {streak.message === "amazing streak" ? (
          <div className="flex justify-center items-center gap-1.5">
            <Flames />
            <span className="text-center text-[#767676] text-xs font-medium ">
              Amazing streak, {streak.daysLeft} days to go!
            </span>
          </div>
        ) : streak.message === "streak broken" ? (
          <div className="flex justify-center items-center gap-1.5">
            <StatonIcon />
            <div className="text-center justify-start text-[#767676] text-xs font-medium">
              {streak.completed} out 7 days, missed weekly target.
            </div>
          </div>
        ) : streak.message === "not started" ? (
          <div className="flex justify-center items-center gap-1.5">
            <InfoIcon />
            <div className="text-center justify-start text-[#767676] text-xs font-medium">
              Tip: Don’t miss a day to meet your target.
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default WeeklyStreaks;

const Flames = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 15.75C12.3137 15.75 15 13.233 15 10.128C15 7.32192 13.4741 5.12859 12.4215 4.08327C12.2263 3.88938 11.9012 3.97505 11.7909 4.22466C11.2307 5.49217 10.0633 7.31705 8.57143 7.31705C7.64812 7.44064 6.23766 6.65133 7.37612 2.73651C7.47863 2.38401 7.10229 2.10085 6.81484 2.33654C5.17845 3.67827 3 6.38357 3 10.128C3 13.233 5.68629 15.75 9 15.75Z"
      fill="#FF5630"
    />
  </svg>
);

const StatonIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.6932 16.6875C9.4657 16.6875 7.6582 14.88 7.6582 12.6525C7.6582 10.425 9.4657 8.6175 11.6932 8.6175C13.9207 8.6175 15.7282 10.425 15.7282 12.6525C15.7282 14.88 13.9207 16.6875 11.6932 16.6875Z"
      fill="#0C0D00"
    />
    <path
      d="M4.76898 8.22748C3.39648 8.22748 2.27148 7.10998 2.27148 5.72998C2.27148 4.34998 3.38898 3.23248 4.76898 3.23248C6.14148 3.23248 7.26648 4.34998 7.26648 5.72998C7.26648 7.10998 6.14148 8.22748 4.76898 8.22748Z"
      fill="#0C0D00"
    />
    <path
      d="M12.4649 5.53503C11.3024 5.53503 10.3574 4.59003 10.3574 3.42753C10.3574 2.26503 11.3024 1.32003 12.4649 1.32003C13.6274 1.32003 14.5724 2.26503 14.5724 3.42753C14.5724 4.59003 13.6274 5.53503 12.4649 5.53503Z"
      fill="#0C0D00"
    />
  </svg>
);
