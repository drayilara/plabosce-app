import { z } from "zod";
import { toast } from "react-hot-toast";

export const REALTIME_SESSION_URL = "https://api.openai.com/v1/realtime/sessions";
export const REALTIME_BASE_URL = "https://api.openai.com/v1/realtime"
export const REALTIME_MODEL = "gpt-4o-mini-realtime-preview-2024-12-17";

export const EMAIL_SENDER = "Plabosce <sodiq@plabosce.com>"


export const defaultSessionObj = {
  id: "",
  name: "",
  script: "",
  ideas: "",
  concerns: "",
  expectations: "",
  keyInfo: "",
  diagnosis: "",
  relevantKnowledge: "",
  email: "",
  voice: "SAz9YHcvj6GT2YYXdXww",
  style: "",
};
  
export interface StationInformation {
  id: string;
  name: string;
  script: string;
  ideas: string;
  concerns: string;
  expectations: string;
  keyInfo: string;
  diagnosis: string;
  relevantKnowledge: string;
  email: string;
  voice: string;
  style: string
}

export function onDeviceFailure(error: Error) {
  console.error(error);
  toast.error(
    "Error acquiring camera or microphone permissions. Please make sure you grant the necessary permissions in your browser and reload the tab"
  );
}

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
      {
        station: "STN-72NEGYXX",
        mock_id: "mock_one",
        module: 23,
        position: 1,
      },
      {
        station: "STN-GUI83G95",
        mock_id: "mock_one",
        module: 22,
        position: 2,
      },
      {
        station: "STN-EN4MIL5Y",
        mock_id: "mock_one",
        module: 21,
        position: 3,
      },
      {
        station: "STN-B7QOGZCU",
        mock_id: "mock_one",
        module: 17,
        position: 4,
      },
      {
        station: "STN-GBN3BLJ4",
        mock_id: "mock_one",
        module: 20,
        position: 5,
      },
      {
        station: "STN-P9LOLFGF",
        mock_id: "mock_one",
        module: 18,
        position: 6,
      },
      {
        station: "STN-1DQTWO56",
        mock_id: "mock_one",
        module: 19,
        position: 7,
      },
      {
        station: "STN-JDYVVN9Y",
        mock_id: "mock_one",
        module: 13,
        position: 8,
      },
      {
        station: "STN-NL6HSWKL",
        mock_id: "mock_one",
        module: 16,
        position: 9,
      },
      {
        station: "STN-TE44RCJA",
        mock_id: "mock_one",
        module: 15,
        position: 10,
      },
      {
        station: "STN-BKBQNYB9",
        mock_id: "mock_one",
        module: 14,
        position: 11,
      },
      {
        station: "STN-WNKA2KE8",
        mock_id: "mock_one",
        module: 14,
        position: 12,
      },
      {
        station: "STN-AXA8MBLL",
        mock_id: "mock_one",
        module: 10,
        position: 13,
      },
      {
        station: "STN-9VB0B2PJ",
        mock_id: "mock_one",
        module: 7,
        position: 14,
      },
      {
        station: "STN-SNASNGTZ",
        mock_id: "mock_one",
        module: 6,
        position: 15,
      },
      {
        station: "STN-A9M22RDC",
        mock_id: "mock_one",
        module: 2,
        position: 16,
      },
    ],
    completed: false,
  },
  {
    id: "mock_two",
    label: "Mock #2",
    stations: [
      {
        station: "STN-8DTCLVZB",
        mock_id: "mock_two",
        module: 23,
        position: 1,
      },
      {
        station: "STN-HLX4HZHX",
        mock_id: "mock_two",
        module: 24,
        position: 2,
      },
      {
        station: "STN-ZJI570FS",
        mock_id: "mock_two",
        module: 21,
        position: 3,
      },
      {
        station: "STN-2921CDLJ",
        mock_id: "mock_two",
        module: 19,
        position: 4,
      },
      {
        station: "STN-HGAYD6NJ",
        mock_id: "mock_two",
        module: 20,
        position: 5,
      },
      {
        station: "STN-4WFIODAQ",
        mock_id: "mock_two",
        module: 19,
        position: 6,
      },
      {
        station: "STN-AJDXBX3D",
        mock_id: "mock_two",
        module: 19,
        position: 7,
      },
      {
        station: "STN-QZMQLU00",
        mock_id: "mock_two",
        module: 19,
        position: 8,
      },
      {
        station: "STN-NQ9H7DXW",
        mock_id: "mock_two",
        module: 18,
        position: 9,
      },
      {
        station: "STN-B8FCWOQE",
        mock_id: "mock_two",
        module: 15,
        position: 10,
      },
      {
        station: "STN-P3C7G9MK",
        mock_id: "mock_two",
        module: 13,
        position: 11,
      },
      {
        station: "STN-6PQ718PW",
        mock_id: "mock_two",
        module: 14,
        position: 12,
      },
      {
        station: "STN-VA4GN24P",
        mock_id: "mock_two",
        module: 10,
        position: 13,
      },
      {
        station: "STN-CBO826CE",
        mock_id: "mock_two",
        module: 7,
        position: 14,
      },
      {
        station: "STN-1IKPUZ3Q",
        mock_id: "mock_two",
        module: 6,
        position: 15,
      },
      {
        station: "STN-R7IXOC61",
        mock_id: "mock_two",
        module: 3,
        position: 16,
      },
    ],
    completed: false,
  },
];

export const FREE_STATION_COUNT = 5;

/* "verse" is a available but ommited on purpose. */
export type Gender = 'male' | 'female';

export interface Voice {
  name: string;
  gender: Gender;
}

export const voices: Voice[] = [
  { name: 'alloy',   gender: 'female'   },
  { name: 'ash',     gender: 'male'   },
  { name: 'ballad',  gender: 'male'   },
  { name: 'coral',   gender: 'female' },
  { name: 'echo',    gender: 'male' },
  { name: 'sage',    gender: 'female' },
  { name: 'shimmer', gender: 'female' },
] as const;

export const elevenLabsVoices = [
  { id: 'IKne3meq5aSn9XLyUdCD',   gender: 'male', name: "Charlie"   },
  { id: 'SAz9YHcvj6GT2YYXdXww',   gender: 'female', name: "River"   },
  { id: 'bIHbv24MWmeRgasZH58o',   gender: 'male', name: "Will"   },
  { id: 'cgSgspJ2msm6clMCkdW9',   gender: 'female', name: "Jessica"   },
  { id: 'cjVigY5qzO86Huf0OWal',   gender: 'male', name: "Eric"   },
  { id: 'iP95p4xoKVk53GoZ742B',   gender: 'male', name: "Chris"   },
  { id: 'pFZP5JQG7iQjIQuC4Bku',   gender: 'female', name: "Lily"   },
  { id: '21m00Tcm4TlvDq8ikWAM',   gender: 'female', name: "Rachel"   },
]

export const mockVariables = {
  instructionTimeInSecs: 60,
  stationTimeInMin: 8,
  totalStations: 16,
};

export const EXTENDED_STATION_LIMIT = 10

