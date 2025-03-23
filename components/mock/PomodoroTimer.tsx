import React from "react"

export default function PomodoroTimer({ timeLeft, totalSeconds }) {
  // Convert the mm:ss string into total seconds left
  const [mm, ss] = timeLeft.split(":").map(Number)
  const secondsLeft = mm * 60 + ss

  // Calculate fraction of time left
  const fraction = totalSeconds > 0 ? secondsLeft / totalSeconds : 0

  // Circle parameters
  const radius = 30
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - fraction * circumference

  return (
    <div className="w-[220px] p-3 flex flex-col items-center justify-center gap-2 mt-2">
      <h3 className="text-xs text-gray-600 font-semibold">
        Time to read instruction
      </h3>
      <div className="relative flex items-center justify-center mt-4">
        <span className="text-md font-bold text-gray-800">{timeLeft}</span>
        <svg
          className="absolute -rotate-90"
          width="70"
          height="70"
        >
          {/* Gray track circle */}
          <circle
            className="text-gray-300"
            stroke="currentColor"
            fill="transparent"
            strokeWidth="6"
            r={radius}
            cx="35"
            cy="35"
          />
          {/* Progress circle in #DAFC08 */}
          <circle
            className="text-[#DAFC08]"
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            r={radius}
            cx="35"
            cy="35"
          />
        </svg>
      </div>
    </div>
  )
}
