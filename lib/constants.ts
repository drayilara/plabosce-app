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
    "stations": [
            {
                "station": "STN-72NEGYXX",
                "mock_id": "mock_one",
                "module": 23,
                "position": 1
            },
            {
                "station": "STN-GUI83G95",
                "mock_id": "mock_one",
                "module": 22,
                "position": 2
            },
            {
                "station": "STN-EN4MIL5Y",
                "mock_id": "mock_one",
                "module": 21,
                "position": 3
            },
            {
                "station": "STN-GBN3BLJ4",
                "mock_id": "mock_one",
                "module": 20,
                "position": 5
            },
            {
                "station": "STN-P9LOLFGF",
                "mock_id": "mock_one",
                "module": 18,
                "position": 6
            },
            {
                "station": "STN-1DQTWO56",
                "mock_id": "mock_one",
                "module": 19,
                "position": 7
            },
            {
                "station": "STN-JDYVVN9Y",
                "mock_id": "mock_one",
                "module": 13,
                "position": 8
            },
            {
                "station": "STN-NL6HSWKL",
                "mock_id": "mock_one",
                "module": 16,
                "position": 9
            },
            {
                "station": "STN-TE44RCJA",
                "mock_id": "mock_one",
                "module": 15,
                "position": 10
            },
            {
                "station": "STN-BKBQNYB9",
                "mock_id": "mock_one",
                "module": 14,
                "position": 11
            },
            {
                "station": "STN-WNKA2KE8",
                "mock_id": "mock_one",
                "module": 14,
                "position": 12
            },
            {
                "station": "STN-AXA8MBLL",
                "mock_id": "mock_one",
                "module": 10,
                "position": 13
            },
            {
                "station": "STN-9VB0B2PJ",
                "mock_id": "mock_one",
                "module": 7,
                "position": 14
            },
            {
                "station": "STN-SNASNGTZ",
                "mock_id": "mock_one",
                "module": 6,
                "position": 15
            },
            {
                "station": "STN-A9M22RDC",
                "mock_id": "mock_one",
                "module": 2,
                "position": 16
            },
            {
                "station": "STN-99LGW70F",
                "mock_id": "mock_one",
                "module": null,
                "position": 4
            }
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
