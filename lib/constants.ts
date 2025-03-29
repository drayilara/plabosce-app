import { z } from "zod";

export const REALTIME_SESSION_URL = "https://api.openai.com/v1/realtime/sessions";
export const REALTIME_BASE_URL = "https://api.openai.com/v1/realtime"
export const REALTIME_MODEL = "gpt-4o-realtime-preview-2024-12-17";

export const ASS_OUTPUT_SCHEMA = z
  .object({
    domains: z.array(
      z
        .object({
          domain: z.string(),
          score: z.number(),
          strengths: z.array(z.string()),
          weaknesses: z.array(z.string()),
          recommendations: z.array(
            z
              .object({
                text: z.string(),
                link: z.string(), 
              })
              .strict()
          ),
        })
        .strict() 
    ),
  })
  .strict();


  export const openaiJsonSchemaForAssOutput = {
    type: "object",
    properties: {
      domains: {
        type: "array",
        items: {
          type: "object",
          properties: {
            domain: { type: "string" },
            score: { type: "number" },
            strengths: {
              type: "array",
              items: { type: "string" },
            },
            weaknesses: {
              type: "array",
              items: { type: "string" },
            },
            recommendations: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
          required: [
            "domain",
            "score",
            "strengths",
            "weaknesses",
            "recommendations",
          ],
          additionalProperties: false,
        },
      },
    },
    required: ["domains"],
    additionalProperties: false,
  };



export const GENERIC_ASS_CRITERIA = {
    dataGathering: [
      "Thoroughness and Accuracy: Ensuring all relevant data is collected accurately, whether through history taking, physical examinations, or practical procedures",
      "Relevance to Diagnosis: Ensuring that the data gathered is relevant to formulating a diagnosis and guiding further investigations",
      "Efficient Use of Time: Prioritizing and collecting essential information within the given time constraints",
      "Appropriate Use of Resources: Selecting and utilizing appropriate tools and techniques for data collection"
    ],
    interPersonalSkills: [
      "Communication Effectiveness: Clear and concise verbal expression, active listening, and adapting communication style to patient needs",
      "Patient-Centered Approach: Demonstrating empathy and respect, involving patients in decision-making, and addressing their concerns and expectations",
      "Cultural Competence: Awareness and respect for cultural differences, adapting approach based on patient's cultural background",
      "Professionalism: Maintaining appropriate boundaries, demonstrating ethical behavior, and respecting patient confidentiality and dignity"
    ],
    management: [
      "Clinical Reasoning: Logical approach to information analysis, appropriate prioritization of clinical tasks, and justification of clinical decisions",
      "Safety Awareness: Identifying and mitigating potential risks, following safety protocols, and recognizing own limitations",
      "Evidence-Based Practice: Application of current guidelines and best practices, critical appraisal of clinical information",
      "Record Keeping: Accurate and concise documentation, appropriate use of medical terminology, ensuring completeness of management plans"
    ]
};

export const weeklyTargets = [
  {
    id: 0,
    title: "Casual",
    emoji: "🔮",
    stats: "3 - 5 stations/week",
    label: "Light Practice",
    color: "bg-black",
  },
  {
    id: 1,
    title: "Focused",
    emoji: "⚡",
    stats: "6 - 7 stations/week",
    label: "Recommended",
    color: "bg-black",
  },
  {
    id: 2,
    title: "Intense",
    emoji: "🔥",
    stats: "8+ stations/week",
    label: "High Performance",
    color: "bg-black",
  },
];


export const mockData = [
  {
    id: "mock_one",
    label: "Mock #1",
    stations: [
      { station: "STN-CBO826CE", mock_id: "mock_one", module: 7, position: 1  },
      { station: "STN-033CZC3R", mock_id: "mock_one", module: 9, position: 2  },
      { station: "STN-GZ15NSL3", mock_id: "mock_one", module: 9, position: 3   },
      { station: "STN-CIL6H6FJ", mock_id: "mock_one", module: 9, position: 4 },
      { station: "STN-JW5PODQT", mock_id: "mock_one", module: 8, position: 5 },
    ],
    completed: false,
  },
  {
    id: "mock_two",
    label: "Mock #2",
    stations: [
      { station: "STN-CZJR2G4F", mock_id: "mock_two", module: 7, position: 1 },
      { station: "STN-5BTC0R1O", mock_id: "mock_two", module: 8, position: 2  },
      { station: "STN-807GPQMY", mock_id: "mock_two", module: 7, position: 3  },
      { station: "STN-UATGSH0N", mock_id: "mock_two", module: 8, position: 4 },
      { station: "STN-KBH494QE", mock_id: "mock_two", module: 7,  position: 5 },
    ],
    completed: false,
  }
];

export const FREE_STATION_COUNT = 5;

export const voices = [
  "alloy",
  "ash",
  "ballad",
  "coral",
  "echo",
  "fable",
  "onyx",
  "nova",
  "sage",
  "shimmer",
  "verse"
]
