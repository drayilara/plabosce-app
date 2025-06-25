import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { log } from '@/lib/slackLogger'; // Assuming logger is in this path
import { nanoid } from 'nanoid';

// Initialize the Supabase admin client
const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);


const MODEL_ID = 'gpt-4.1-mini-2025-04-14';

/**
 * Creates a prompt for the AI to generate a station name from a script.
 * @param {string} script - The patient script for the station.
 * @returns {string} The formatted prompt.
 */

/**
 * Creates a refined prompt for the AI to generate a consistent and neutral station name.
 * @param {string} script - The patient script for the station.
 * @returns {string} The formatted prompt.
 */
/**
 * Creates a highly robust prompt for the AI to generate a consistent and neutral station name.
 * It now includes a priority of rules to handle specific ages first, and then infer
 * the life stage (e.g., Child, Teenager, Elderly) from context if no age is given.
 *
 * @param {string} script - The patient script for the station.
 * @returns {string} The formatted prompt.
 */
function createStationNamePrompt(script: string): string {
  return `
    You are an AI assistant that creates titles for medical simulation scenarios for the PLAB 2 exam.
    Your goal is to summarize a patient script into a neutral title that mimics the initial presenting complaint.

    ---
    **RULES:**
    1.  **DO NOT** reveal the final diagnosis or use diagnostic language.
    2.  **DO NOT** include specific red flags, test results, or complex medical history.
    3.  **DO NOT** add any explanation, preamble, or quotation marks in your response.

    ---
    **MANDATORY FORMULA & PRIORITY OF RULES:**
    You must generate a title by following these rules in order of priority:

    **RULE 1: Use Specific Age (Highest Priority)**
    - If a specific age number (e.g., "57-year-old", "8-year-old") is written in the script, you MUST use it.
    - FORMULA: "[Age]-year-old [gender/person] with [the primary symptom]"

    **RULE 2: Infer Life Stage from Context (Fallback)**
    - If, AND ONLY IF, no specific age number is given, you MUST infer the patient's life stage from the script's context.
    - Use one of these standard adjectives: 'Infant', 'Child', 'Teenager', 'Young adult', 'Adult', 'Elderly person'.
    - FORMULA: "[Inferred Adjective] [gender/person] with [the primary symptom]"
    - *Clues for Inference:* If the script mentions school or parents, infer 'Child' or 'Teenager'. If it mentions being retired or having grandchildren, infer 'Elderly person'. If no clues are given, default to 'Adult'.

    **RULE 3: Gender**
    - For [gender/person], use 'man', 'woman', 'boy', or 'girl' if specified. If no gender is specified, use 'person'.

    ---
    **EXAMPLES:**

    **Example 1 (Rule 1 - Specific Age):**
    SCRIPT: "You are Will Smith, a 57-year-old man who arrived with severe chest pain..."
    CORRECT OUTPUT: 57-year-old man with chest pain

    **Example 2 (Rule 2 - Inferred Adjective 'Child'):**
    SCRIPT: "You are a young boy brought to the clinic by your mother. You have had a painful earache for two days..."
    CORRECT OUTPUT: Child with an earache

    **Example 3 (Rule 2 - Inferred Adjective 'Elderly'):**
    SCRIPT: "You are a retired woman living in a care facility who has had a fall..."
    CORRECT OUTPUT: Elderly woman with a fall
    
    **Example 4 (Rule 2 - Default to 'Adult'):**
    SCRIPT: "You are a person who works in a busy office and has developed persistent back pain..."
    CORRECT OUTPUT: Adult person with back pain
    ---

    Now, generate the station name for the following script using the mandatory formula and priority of rules.

    **PATIENT SCRIPT:**
    ${script}
  `;
}

export async function POST(req) {
  const request_id = `req_${nanoid(10)}`;
  const startTime = performance.now();


  try {
    // 1. Go into the stations table and fetch all stations
    const { data: stations, error: fetchError } = await supabaseAdmin
      .from('stations')
      .select('station_id, station_name, simulation_data_patient_script');

    if (fetchError) {
      throw new Error(`Supabase fetch error: ${fetchError.message}`);
    }

    if (!stations || stations.length === 0) {
        return NextResponse.json({ message: 'No stations found to process.' });
    }
    


    // Process all stations in parallel
    const results = await Promise.allSettled(
      stations.map(async (station) => {
        try {
          // 2. Use Vercel AI SDK to generate a new station name
          const prompt = createStationNamePrompt(station.simulation_data_patient_script);
          
          const { text: newStationName } = await generateText({
            model: openai(MODEL_ID),
            prompt: prompt,
            temperature: 0.5, // Encourage more deterministic output
          });
          
          if(!newStationName) {
            throw new Error("AI returned an empty name.");
          }

          // 3. Update the station with the new name
          const { error: updateError } = await supabaseAdmin
            .from('stations')
            .update({ station_name: newStationName.trim() })
            .eq('station_id', station.station_id);

          if (updateError) {
            throw new Error(`Supabase update error: ${updateError.message}`);
          }
          
          return {
            station_id: station.station_id,
            old_station_name: station.station_name,
            new_station_name: newStationName.trim(),
            script: station.simulation_data_patient_script,
          };

        } catch (error) {
           
          throw error; // Propagate error to be caught by Promise.allSettled
        }
      })
    );

    const successfulUpdates = results.filter(r => r.status === 'fulfilled').map(r => r.value);
    const failureCount = results.length - successfulUpdates.length;
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);

    // 4. Return the results to the client
    return NextResponse.json({
        successCount: successfulUpdates.length,
        failureCount: failureCount,
        results: successfulUpdates
    });
    
  } catch (error) {
    
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
  }
}