import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { record } = await req.json();

    const name =
      record.raw_user_meta_data?.full_name ??
      record.raw_user_meta_data?.name ??
      '';

    const payload = {
      type: 'signup',
      record: { name, to: record.email },
    };

    await insertUser(record).then(({ error }) => {
      if (error) console.error("Error inserting user to db. ", error);
    });

    fetch(`${process.env.BASE_URL}/api/send-mail`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(console.error);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.log("CRITICAL ERROR, SUPABASE HOOK FAILURE FOR SIGN UP: ", error)
    return NextResponse.json({ error }, { status: 500 });
  }
}




async function insertUser(record) {
  const { id, email, raw_user_meta_data } = record;

  const name =
    raw_user_meta_data?.full_name ??
    raw_user_meta_data?.name ??
    null;                  

  return supabaseAdmin
    .from('users')         
    .upsert(
      {
        id,
        email,
        name,
      },
      { onConflict: 'id' }
    );
}