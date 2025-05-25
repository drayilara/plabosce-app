import React from 'react';
import { FiInfo } from 'react-icons/fi';

type InfoAlertProps = {
  title: string;
  messages: string[];
};

function renderMessage(str: string) {
  const parts = str.split(/(\*\*[^*]+\*\*)/g);      // keep the **bold** parts
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export default function InfoAlert({ title, messages }: InfoAlertProps) {
  return (
    <div className="mx-auto flex w-full max-w-md space-x-4 rounded-2xl bg-white p-4 shadow-lg">
      {/* text block */}
      <div>
        <h3 className="mb-2 text-lg font-bold text-black">{title}</h3>

        <ul className="space-y-1 text-sm text-gray-700">
          {messages.map((m) => (
            <li key={m} className="leading-snug">
              {renderMessage(m)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
