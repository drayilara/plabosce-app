import _ from "lodash";

interface InstructionsPanelProps {
  whereYouAre: string;
  whoThePatientIs: string;
  additionalInfo: string;
  specialNote: string;
  whatYouMustDo: string;
}

export default function InstructionsPanel({
  whereYouAre,
  whoThePatientIs,
  additionalInfo,
  specialNote,
  whatYouMustDo,
}: InstructionsPanelProps) {
  return (
    <div className="p-6 space-y-4">
      <Section title="Where You Are" text={whereYouAre} />

      <Section title="Who the patient is" text={whoThePatientIs} />

      <Section title="Additional Information" text={additionalInfo} />

      <Section title="Special Note" text={specialNote || "None"} />

      <Section title="What You Must Do" text={whatYouMustDo} />

    </div>
  );
}


function Section({ title, text }: { title: string, text: string }) {
  return (
    <div className="space-y-1">
      <h5 className="font-medium text-sm">{title}</h5>
      <p className="text-gray-900 text-md leading-tight">
        {_.startCase(text)}
      </p>
    </div>
  );
}