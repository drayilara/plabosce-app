// app/api/cron/inactivity/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const MAX_NUDGES = 8;
const DAYS_INACTIVE = 7;

async function fetchCandidates() {
  const cutoff = new Date(Date.now() - DAYS_INACTIVE * 864e5)
    .toISOString()
    .split("T")[0];
  const { data, error } = await supabaseAdmin
    .from("user_events")
    .select("id, inactivity_nudge_count")
    .or(`last_session_date.is.null,last_session_date.lte.${cutoff}`)
    .is("hit_limit_date", null)
    .is("payment_date", null)
    .or(
      `inactivity_nudge_count.lt.${MAX_NUDGES},inactivity_nudge_count.is.null`
    );
  if (error) throw error;
  return data!;
}



async function sendInactivityEmail(id: string) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("email, name")
    .eq("id", id)
    .single();
    if (error || !data) throw error;

    console.log("Sending email to: ", data.email);

  await fetch(`${process.env.BASE_URL}/api/send-mail`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "inactivity",
      record: { name: data.name, to: data.email },
    }),
  });
}

async function incrementNudgeCount(id: string, current: number | null) {
  const next = (current || 0) + 1;
  const { error } = await supabaseAdmin
    .from("user_events")
    .update({ inactivity_nudge_count: next })
    .eq("id", id);
  if (error) throw error;
}

export async function GET() {
  try {
      const users = await fetchCandidates();
      console.log("candidates: ", users);
    await Promise.all(
      users.map(async (u) => {
        await sendInactivityEmail(u.id);
        await incrementNudgeCount(u.id, u.inactivity_nudge_count);
      })
    );
    console.log("notified: ", users);
    return NextResponse.json({ notified: users });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
