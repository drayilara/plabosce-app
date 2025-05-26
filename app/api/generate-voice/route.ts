// app/api/voice-style/route.ts (Next 13/14 “app” router)
// -------------------------------------------------------
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { openai } from '@ai-sdk/openai';
import { generateObject } from 'ai';
import { z } from 'zod';
import pLimit from 'p-limit';
import { getVoiceStyle } from '@/lib/prompts';  // returns the system/user prompt

// ─────────────────────────────────────────────────────────
// initialise Supabase “service-role” client (can bypass RLS)
const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// optional – run on the edge if your SDKs support it
// export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    // 1️⃣ Fetch every station’s raw conversation fields
    const { data: stations, error: fetchError } = await supabaseAdmin
      .from('stations')
      .select(
        'id, simulation_data_patient_script, simulation_data_ideas, simulation_data_concerns, simulation_data_expectations',
      );

    if (fetchError) throw fetchError;
    if (!stations || stations.length === 0)
      return NextResponse.json(
        { message: 'No stations found.' },
        { status: 200 },
      );

    // 2️⃣ Process each station with limited concurrency
    const limit = pLimit(5); // max 5 in parallel
    const results = await Promise.all(
      stations.map((station) =>
        limit(async () => {
          const {
            id,
            simulation_data_patient_script: script,
            simulation_data_ideas: ideas,
            simulation_data_concerns: concerns,
            simulation_data_expectations: expectations,
          } = station;

          try {
            // build the prompt
            const { object } = await generateObject({
              model: openai('gpt-4o-mini'),
              // your prompt helper wraps the four vars into a single string
              prompt: getVoiceStyle({ script, ideas, concerns, expectations }),
              schema: z.object({
                style: z.string(),
                sex: z.string(),
                voice: z.enum([
                  'alloy',
                  'ash',
                  'ballad',
                  'coral',
                  'echo',
                  'sage',
                  'shimmer',
                ]),
              }),
            });

            const { voice, style } = object;

            // 3️⃣ Write back to this row
            const { error: updateError } = await supabaseAdmin
              .from('stations')
              .update({ voice, voice_style: style })
              .eq('id', id);

            if (updateError) throw updateError;

            return { id, voice, style, status: 'ok' };
          } catch (rowErr) {
            console.error(`Station ${id} failed:`, rowErr);
            return { id, error: (rowErr as Error).message, status: 'error' };
          }
        }),
      ),
    );

    return NextResponse.json(
      {
        updated: results.filter((r) => r.status === 'ok'),
        errors: results.filter((r) => r.status === 'error'),
      },
      { status: 200 },
    );
  } catch (err) {
    console.error('Route failure:', err);
    return new NextResponse(
      err instanceof Error ? err.message : String(err),
      { status: 500 },
    );
  }
}
