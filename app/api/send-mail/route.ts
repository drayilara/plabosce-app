import { NextRequest, NextResponse } from 'next/server';
import sendWelcomeEmail from "@/lib/send-welcome-mail";


export async function POST(req: NextRequest) {
  try {
    const { type, record } = await req.json();

    switch (type) {
      case 'signup':
        await sendWelcomeEmail(record.name, record.to);
        break;
      case 'inactivity':
      
        break;
      case 'purchase':
        
        break;
      default: console.log("No matching event to send email.");
        break;
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}