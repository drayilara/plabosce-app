import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { openai } from '@ai-sdk/openai';
import { generateObject } from 'ai';
import { z } from 'zod';
import pLimit from 'p-limit';
import {elevenLabsVoices} from '@/lib/constants'
import { getVoiceStyle } from '@/lib/prompts'; 

// ─────────────────────────────────────────────────────────
// initialise Supabase “service-role” client (can bypass RLS)
const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const ALL_VOICES = [
  { id: "IKne3meq5aSn9XLyUdCD", gender: "male", name: "Charlie" },
  { id: "bIHbv24MWmeRgasZH58o", gender: "male", name: "Will" },
  { id: "21m00Tcm4TlvDq8ikWAM", gender: "male", name: "Adam" },
  { id: "cjVigY5qzO86Huf0OWal", gender: "male", name: "James" },
  { id: "SAz9YHcvj6GT2YYXdXww", gender: "female", name: "River" },
  { id: "cgSgspJ2msm6clMCkdW9", gender: "female", name: "Jessica" },
  { id: "iP95p4xoKVk53GoZ742B", gender: "female", name: "Rachel" },
  { id: "pFZP5JQG7iQjIQuC4Bku", gender: "female", name: "Nicole" },
];
const MALE_VOICES = ALL_VOICES.filter((v) => v.gender === "male");
const FEMALE_VOICES = ALL_VOICES.filter((v) => v.gender === "female");

function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

/**
 * Creates a shuffled list of voices, de-prioritizing the last-used voice for each gender.
 * @param lastUsed - An object tracking the last used male and female voice IDs.
 * @returns A shuffled array of all voice objects for the AI prompt.
 */
function getPrioritizedVoices(lastUsed: {
  male: string | null;
  female: string | null;
}): typeof ALL_VOICES {
  let malePool = [...MALE_VOICES];
  let femalePool = [...FEMALE_VOICES];

  // De-prioritize the last used male voice, if any
  if (lastUsed.male) {
    const index = malePool.findIndex((v) => v.id === lastUsed.male);
    if (index !== -1) {
      const [removed] = malePool.splice(index, 1);
      malePool.push(removed);
    }
  }

  // De-prioritize the last used female voice, if any
  if (lastUsed.female) {
    const index = femalePool.findIndex((v) => v.id === lastUsed.female);
    if (index !== -1) {
      const [removed] = femalePool.splice(index, 1);
      femalePool.push(removed);
    }
  }

  return [...shuffleArray(malePool), ...shuffleArray(femalePool)];
}



// optional – run on the edge if your SDKs support it
// export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    // 1️⃣ Fetch every station’s raw conversation fields
    const { data: stations, error: fetchError } = await supabaseAdmin
      .from("stations")
      .select("id, simulation_data_patient_script");

    if (fetchError) throw fetchError;
    if (!stations || stations.length === 0)
      return NextResponse.json(
        { message: "No stations found." },
        { status: 200 }
      );

    // 2️⃣ In-memory state to track last used voice IDs for this batch run
    const lastUsedVoiceByGender: {
      male: string | null;
      female: string | null;
    } = {
      male: null,
      female: null,
    };

    // 2️⃣ Process each station with limited concurrency
    const limit = pLimit(5); // max 5 in parallel
    const results = await Promise.all(
      stations.map((station) =>
        limit(async () => {
          const { id, simulation_data_patient_script: script } = station;

          try {
            // build the prompt

            // Create a shuffled copy for each request
            const prioritizedVoices = getPrioritizedVoices(lastUsedVoiceByGender);

            // Now, create the prompt using a modified getVoiceStyle
            // that accepts the shuffled list.
            const prompt = getVoiceStyle({ script, availableVoices: prioritizedVoices });

            const { object } = await generateObject({
              model: openai("gpt-4o-mini"),
              prompt,
              schema: z.object({
                voice: z.enum([
                  "IKne3meq5aSn9XLyUdCD",
                  "SAz9YHcvj6GT2YYXdXww",
                  "bIHbv24MWmeRgasZH58o",
                  "cgSgspJ2msm6clMCkdW9",
                  "cjVigY5qzO86Huf0OWal",
                  "iP95p4xoKVk53GoZ742B",
                  "pFZP5JQG7iQjIQuC4Bku",
                  "21m00Tcm4TlvDq8ikWAM",
                ]),
              }),
            });

             const { voice } = object;

            const selectedVoiceInfo = ALL_VOICES.find(
              (v) => v.id === voice
            );
            if (selectedVoiceInfo) {
              lastUsedVoiceByGender[
                selectedVoiceInfo.gender as "male" | "female"
              ] = selectedVoiceInfo.id;
            }


            // 3️⃣ Write back to this row
            const { error: updateError } = await supabaseAdmin
              .from("stations")
              .update({ voice })
              .eq("id", id);

            if (updateError) throw updateError;

            return { id, voice, status: "ok" };
          } catch (rowErr) {
            console.error(`Station ${id} failed:`, rowErr);
            return { id, error: (rowErr as Error).message, status: "error" };
          }
        })
      )
    );

    return NextResponse.json(
      {
        updated: results.filter((r) => r.status === "ok"),
        errors: results.filter((r) => r.status === "error"),
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Route failure:', err);
    return new NextResponse(
      err instanceof Error ? err.message : String(err),
      { status: 500 },
    );
  }
}
