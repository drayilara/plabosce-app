"use client";
import React from "react";
import { ArrowLeft } from "lucide-react";

interface Domain {
  domain: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: {
    text: string;
    link: string;
  }[];
}

interface AssessmentData {
  domains: Domain[];
  diagnosis: string
}

function getScoreLabel(score: number) {
  if (score >= 3) return { label: "Excellent", color: "text-green-600" };
  if (score >= 2) return { label: "Average", color: "text-yellow-600" };
  return { label: "Needs Work", color: "text-red-600" };
}

function calculateOverallScore(domains: Domain[]): string {
  const total = domains.reduce((sum, d) => sum + d.score, 0);
  const average = total / domains.length; // e.g. 2.5
  return average.toFixed(1);
}

export default function Assessment({ onBack, assessment }: { onBack: () => void, assessment: AssessmentData }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const overallScoreString = calculateOverallScore(assessment.domains);
  const overallScore = Number(overallScoreString);
  const overallLabel = getScoreLabel(overallScore);

  function toggleIndex(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-6 space-y-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center mb-4 text-sm text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Practice Stations
      </button>

      {/* Overall Score Card */}
      <div className="bg-gray-50 border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Overall Performance</h2>
            <p className="text-gray-500 mt-1">
              Average score across all domains
            </p>
            <p className={`mt-2 font-medium ${overallLabel.color}`}>
              {overallLabel.label}
            </p>
          </div>
          <div className="text-4xl font-bold">{overallScoreString}/4</div>
        </div>

        <div className="border-t pt-4">
            <h3 className="text-lg font-semibold mb-2">Diagnosis</h3>
            <p className="text-muted-foreground">
              {assessment.diagnosis}
            </p>
        </div>
      </div>

      {/* Domain Breakdown Accordion */}
      <div className="border rounded-lg">
        <div className="border-b p-4">
          <h3 className="text-xl font-semibold">Domain Breakdown</h3>
        </div>
        <div className="p-4">
          {assessment.domains.map((domain, index) => {
            const isOpen = openIndex === index;
            const domainLabel = getScoreLabel(domain.score);

            return (
              <div key={index} className="border-b">
                {/* Accordion Trigger Section */}
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="font-medium text-black">
                    {domain.domain}
                  </span>
                  <span
                    className={`font-medium ${domainLabel.color} flex items-center`}
                  >
                    {domainLabel.label} ({domain.score})
                    {/* A simple Chevron arrow */}
                    <svg
                      className={`ml-2 h-4 w-4 transform transition-transform ${
                        isOpen ? "rotate-90" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="pb-4 pl-2 text-black">
                    {/* Strengths */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-green-600 mb-2">
                        Strengths
                      </h4>
                      <ul className="list-disc list-inside space-y-1">
                        {domain.strengths.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-red-600 mb-2">
                        Areas for Improvement
                      </h4>
                      <ul className="list-disc list-inside space-y-1">
                        {domain.weaknesses.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommendations */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-blue-600 mb-2">
                        Recommendations
                      </h4>
                      <ul className="space-y-2">
                        {domain.recommendations.map((rec, idx) => (
                          <li key={idx}>
                            <a
                              href={rec.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center text-black hover:underline"
                            >
                              {rec.text}
                              <svg
                                className="ml-1 h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
