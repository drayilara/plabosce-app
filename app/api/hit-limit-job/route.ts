// app/api/cron/hit-limit/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const TODAY = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
const OFFSETS: readonly [1, 4, 7] = [1, 4, 7];
const MAX_NUDGES     = OFFSETS.length;       // 3
const NEXT_GAP_DAYS  = 3;                    // gap after 1-day and 4-day mails

/* ---------------------------------------------------------------------- */
async function fetchDue() {
  const { data, error } = await supabase
    .from('user_events')
    .select('id, hit_limit_nudge_count')
    .eq('hit_limit_date', TODAY)
    .is('payment_date', null);

  if (error) throw error;
  return data ?? [];
}

async function sendMail(id: string, count: number) {
  const { data, error } = await supabase
    .from('users')
    .select('email, name')
    .eq('id', id)
    .single();
  if (error || !data) throw error;

  await fetch(`${process.env.BASE_URL}/api/send-mail`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'hit_limit',
      record: { name: data.name, to: data.email, limit: OFFSETS[count] },
    }),
  });
}

function datePlus(days: number) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);  // YYYY-MM-DD
}

async function bump(id: string, current: number | null) {
  const nextCount = (current ?? 0) + 1;

  if (nextCount >= MAX_NUDGES) {
    // all 3 mails sent → reset columns and flag completion
    await supabase
      .from('user_events')
      .update({
        hit_limit_nudge_count: null,
        hit_limit_date:        null,
        hit_limit_mails_all_sent: true,
      })
      .eq('id', id);
  } else {
    // schedule next run
    await supabase
      .from('user_events')
      .update({
        hit_limit_nudge_count: nextCount,
        hit_limit_date: datePlus(NEXT_GAP_DAYS),
      })
      .eq('id', id);
  }
}

/* ---------------------------------------------------------------------- */
export async function GET() {
  try {
    const dueUsers = await fetchDue();

    for (const u of dueUsers) {
      const count = u.hit_limit_nudge_count ?? 0;
      await sendMail(u.id, count);
      await bump(u.id, u.hit_limit_nudge_count);
    }

    return NextResponse.json({ notified: dueUsers.length });
  } catch (e) {
    console.log("error: ", e)
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
