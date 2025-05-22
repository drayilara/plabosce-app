import {capitalize} from "lodash";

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
      <Section title="Where You Are">
        {whereYouAre}
      </Section>
      <Section title="Who the patient is">
        {capitalize(whoThePatientIs)}
      </Section>
      <Section title="Additional Information">
        {capitalize(additionalInfo)}
      </Section>
      <Section title="Special Note">
        {capitalize(specialNote || 'None')}
      </Section>
      <Section title="What You Must Do">
        {capitalize(whatYouMustDo)}
      </Section>
    </div>
  );
}


function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <h5 className="font-medium text-sm">{title}</h5>
      <p className="text-gray-900 text-md leading-tight">{children}</p>
    </div>
  )
}