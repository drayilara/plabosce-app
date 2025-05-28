import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    // 1. Parse payload
    const { users: emails } = await request.json();
    if (!Array.isArray(emails) || emails.length === 0) {
      return NextResponse.json(
        { error: 'Request body must be { users: string[] }' },
        { status: 400 }
      );
    }

    const now = new Date();
    const expiration = new Date(now);
    expiration.setDate(now.getDate() + 14);

    const subscription = {
      status: 'tester',
      plan: 'Tester',
      created_at: now.toISOString(),
      expiration_date: expiration.toISOString(),
    };

    // 3. Update all matching users in one go
    const { data, error } = await supabaseAdmin
      .from('users')
      .update({ subscription })
      .in('email', emails);

    if (error) throw error;

    return NextResponse.json(
      {
        done: true,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('grant-testers error:', err);
    return new NextResponse(
      err instanceof Error ? err.message : String(err),
      { status: 500 }
    );
  }
}
