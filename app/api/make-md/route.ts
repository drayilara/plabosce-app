import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { openai } from '@ai-sdk/openai';
import { generateText } from 'ai'
import { markdownPrompt } from '@/lib/prompts';

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    const { station_id } = await req.json()

    // 1) Fetch existing raw text
    const { data: row, error: fetchError } = await supabaseAdmin
      .from('stations')
      .select('metadata_knowledge')
      .eq('station_id', station_id)
      .single()
    if (fetchError) throw fetchError
    const rawText = row.metadata_knowledge

    // 2) Convert to Markdown via AI
    const prompt = `${markdownPrompt}. Here is the raw text to convert: ${rawText}`

    const { text: markdown } = await generateText({
      model: openai('gpt-4.1-nano-2025-04-14'),
      prompt,
      temperature: 0.3
    })

    // 3) Write the Markdown back to the same field
    const { error: updateError } = await supabaseAdmin
      .from('stations')
      .update({ metadata_knowledge: markdown })
      .eq('station_id', station_id)
    if (updateError) throw updateError

    return NextResponse.json({ done: true, markdown }, { status: 200 })
  } catch (error) {
    console.error('Markdown conversion error', error)
    return NextResponse.json(
      { error: 'Failed to convert station metadata to Markdown' },
      { status: 500 }
    )
  }
}

