import { NextRequest, NextResponse } from 'next/server';
import sendWelcomeEmail from "@/lib/send-welcome-mail";
import sendInactivityEmail from "@/lib/send-inactivity-mail";
import sendHitLimitMail from "@/lib/send-hit-limit-mail";
import sendPaymentSuccessMail from "@/lib/send-payment-success-mail"

const HIT_LIMIT_CODE = "SODIQ5"

export async function POST(req: NextRequest) {
  try {
    const { type, record } = await req.json();

    switch (type) {
      case 'signup':
        await sendWelcomeEmail(record.name, record.to);
        break;
      case 'inactivity':
        await sendInactivityEmail(record.name, record.to);
        break;
      case 'hit_limit':
        await sendHitLimitMail(record.name, record.to, record.limit, HIT_LIMIT_CODE);
        break;
      case 'payment_success':
        await sendPaymentSuccessMail(record.name, record.to);
        break;
      default: console.log("No matching action found in /api/send-mail");
        break;
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.log("Error sending mail: ", error);
    return NextResponse.json({ error }, { status: 500 });
  }
}