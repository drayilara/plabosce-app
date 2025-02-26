"use client";
import EventLog from "@/components/vestige/EventLog";
import SessionControls from "@/components/vestige/SessionControls";
import useWebRTCSession from "@/hooks/useWebRTCSession";


export default function App() {
  const {
    startSession,
    stopSession,
    conversation,
    averageSessionTimeInSeconds,
    sendTextMessage,
    sendClientEvent,
    events,
    isSessionActive,
  } = useWebRTCSession();

  console.log("conversation", conversation);
  console.log("sessionDurations", averageSessionTimeInSeconds);
  
  return (
    <>
      <nav className="absolute top-0 left-0 right-0 h-16 flex items-center">
        <div className="flex items-center gap-4 w-full m-4 pb-2 border-0 border-b border-solid border-gray-200">
          <h1>realtime console</h1>
        </div>
      </nav>
      <main className="absolute top-16 left-0 right-0 bottom-0">
        <section className="absolute top-0 left-0 right-[380px] bottom-0 flex">
          <section className="absolute h-32 left-0 right-0 bottom-0 p-4">
            <SessionControls
              startSession={startSession}
              stopSession={stopSession}
              sendClientEvent={sendClientEvent}
              sendTextMessage={sendTextMessage}
              events={events}
              isSessionActive={isSessionActive}
            />
          </section>
        </section>
      </main>
    </>
  );
}
