import React from "react";

/**
 * Pure‑display circular timer that accepts flexible time formats, e.g.
 * "01:30"  → 1 min 30 s
 * "01m :30s" → 1 min 30 s
 * "90"   → 90 s
 */
export const InstructionTimerGradient = ({ timeLeft = "03:00", totalSeconds = 180 }) => {
  /* --- helper to turn "mm:ss" or "01m :30s" into seconds --- */
  const parseTime = (str) => {
    // grab all digit groups in order
    const parts = str.match(/\d+/g) || [];
    if (parts.length >= 2) {
      const [m, s] = parts;
      return parseInt(m, 10) * 60 + parseInt(s, 10);
    }
    if (parts.length === 1) return parseInt(parts[0], 10);
    return 0;
  };

  const secsLeft = parseTime(timeLeft);
  const fraction = totalSeconds > 0 ? Math.max(0, Math.min(1, secsLeft / totalSeconds)) : 0;
  const angle = 360 * fraction; // for conic‑gradient

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h3 className="mb-4 text-sm font-medium text-gray-700">Time to read instruction</h3>

      {/* Ring built with conic‑gradient */}
      <div className="relative h-32 w-32">
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(#3b82f6 ${angle}deg, #e5e7eb 0deg)`
          }}
        />

        {/* Inner white disc */}
        <div className="absolute inset-2 flex items-center justify-center rounded-full border-2 border-gray-100 bg-white shadow-lg">
          <span className="text-xl font-semibold text-gray-800" style={{ fontFamily: 'var(--font-fira-code)' }}>{timeLeft}</span>
        </div>
      </div>
    </div>
  );
};

// Quick preview with the flexible format "01m :30s"
export default function InstructionTimerGradientPreview({timeLeft, totalSeconds}) {
  return (
    <div className="flex items-center justify-center">
      <InstructionTimerGradient timeLeft={timeLeft} totalSeconds={totalSeconds} />
    </div>
  );
}
