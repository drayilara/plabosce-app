import React from "react";


export default function TranscriptionView({ combinedTranscriptions }) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [combinedTranscriptions]);

  return (
    <div className="p-6">
      <h3 className="text-lg font-medium mb-4">Session Transcripts</h3>
      <div
        ref={containerRef}
        className="h-[300px] max-h-[300px] overflow-y-auto space-y-3 text-sm"
      >
        {combinedTranscriptions.map((segment) => {
          const who = segment.role === "assistant" ? "Patient" : "You";
          return (
            <div key={segment.id} className="pb-2 border-b border-gray-100">
              <p className="font-medium">{who}:</p>
              <p className="text-gray-600">{segment.text}</p>
            </div>
          );
        })}
      </div>
    </div>

  );
}
