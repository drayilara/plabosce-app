import { NextResponse } from "next/server";
import createRealtimeSession from "@/lib/createRealtimeSession";

export async function GET() {
  try {
    const data = await createRealtimeSession();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Session creation error:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
