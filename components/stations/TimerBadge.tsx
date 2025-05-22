import React from 'react';
import CountDown from "@/components/icons/Countdown";

interface TimerBadgeProps {
  time: string;
}

const TimerBadge: React.FC<TimerBadgeProps> = ({ time }) => {
  return (
    <div className="inline-flex items-center bg-neutral-300 gap-2 rounded-[12px] px-3 py-2 text-sm text-gray-800">
      <CountDown />
      <span className="font-semibold" style={{ fontFamily: 'var(--font-fira-code)' }}>{time}</span>
    </div>
  );
};

export default TimerBadge;
