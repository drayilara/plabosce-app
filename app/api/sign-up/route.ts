import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { log } from "@/lib/slackLogger";
import { nanoid } from "nanoid";

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const ENDPOINT_NAME = "/api/sign-up";

export async function POST(req: NextRequest) {
  const request_id = `req_${nanoid(10)}`;
  let record; // Declare here to make it accessible in the catch block

  try {
    const payload = await req.json();
    record = payload.record;

    if (!record || !record.id || !record.email) {
      throw new Error("Received invalid record from Supabase webhook.");
    }

    const name =
      record.raw_user_meta_data?.full_name ??
      record.raw_user_meta_data?.name ??
      '';

    // --- MODIFIED: Proper error handling for database insertion ---
    const { error: insertError } = await insertUser(record);
    if (insertError) {
      // If the DB insert fails, throw an error to trigger the main catch block
      throw new Error(`Failed to insert user into DB: ${insertError.message}`);
    }

    // --- MODIFIED: Proper error handling for email sending ---
    const mailPayload = {
      type: 'signup',
      record: { name, to: record.email },
    };

    const mailResponse = await fetch(`${process.env.BASE_URL}/api/send-mail`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mailPayload),
    });

    if (!mailResponse.ok) {
        // If the email API returns an error, throw to trigger the main catch block
        throw new Error(`Failed to send welcome email. Status: ${mailResponse.status}`);
    }

    // --- Success Notification ---
    // This log only runs if all previous steps succeeded
    await log({
      level: "info",
      message: "🎉 New User Signed Up!",
      context: {
        requestId: request_id,
        userId: record.id,
        userEmail: record.email,
        userName: name,
      },
      endpoint: ENDPOINT_NAME,
    });

    return NextResponse.json({ success: true });
    
  } catch (error) {
    // --- Centralized Error Alerting ---
    await log({
      level: "error",
      message: "Supabase signup hook failure",
      context: {
        requestId: request_id,
        userId: record?.id || "Unknown",
        userEmail: record?.email || "Unknown",
        errorMessage: error.message,
        errorStack: error.stack,
      },
      endpoint: ENDPOINT_NAME,
    });
    
    // Return a generic error response
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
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