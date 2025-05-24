import PatientPanel from "@/components/stations/LiveKitPatientAudioTrack";
import InstructionsPanel from "@/components/stations/InstructionPanel";
import Findings from "@/components/stations/Findings";

function MainStationUI({
  audioTrack,
  agentState,
  activeTab,
  setActiveTab,
  labs,
  imageUrl,
  exams,
  handleImageFindings,
  handleLabFindings,
  handlePhysicalFindings,
  whereYouAre,
  whoThePatientIs,
  additionalInfo,
  specialNote,
  whatYouMustDo,
}) {
  const tabs = [
    { id: "instructions", label: "Instructions" },
    { id: "patient", label: "Patient" },
    { id: "findings", label: "Findings" },
  ] as const;

  return (
    <div className="flex-grow w-full max-lg:p-6 py-6 flex justify-center">
      <div className="w-full max-w-[700px] relative">
        <div className="bg-white rounded-xl shadow-md overflow-scroll">
          <div>
            {activeTab === "instructions" && (
              <InstructionsPanel
                whereYouAre={whereYouAre}
                whoThePatientIs={whoThePatientIs}
                additionalInfo={additionalInfo}
                specialNote={specialNote}
                whatYouMustDo={whatYouMustDo}
              />
            )}

            {activeTab === "patient" && (
              <PatientPanel agentState={agentState} audioTrack={audioTrack} />
            )}
            
            {activeTab === "findings" && (
              <Findings
                labs={labs}
                imageUrl={imageUrl}
                exams={exams}
                handleImageFindings={handleImageFindings}
                handleLabFindings={handleLabFindings}
                handlePhysicalFindings={handlePhysicalFindings}
              />
            )}
          </div>

          {/* ─── Tabs at the Bottom ───────────────────────────────────── */}
          <div className="relative border-t bg-gray-50 border-1 border-gray-100 rounded-md">
            <div className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-1 py-3 text-center text-sm font-medium transition-colors duration-200
                    ${
                      activeTab === tab.id
                        ? "text-gray-900 bg-neutral-200"
                        : "text-gray-500 hover:text-gray-700"
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div
              className="absolute bottom-0 h-0.5 bg-blue-500 transition-all duration-300"
              style={{
                width: `${100 / tabs.length}%`,
                left: `${
                  tabs.findIndex((t) => t.id === activeTab) *
                  (100 / tabs.length)
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainStationUI;
