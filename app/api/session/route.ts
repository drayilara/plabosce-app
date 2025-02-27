import { NextResponse, NextRequest } from "next/server";
import createRealtimeSession from "@/lib/createRealtimeSession";

export async function POST(req: NextRequest) {
  try {
    const stationInformation = await req.json();

    console.log(stationInformation)
    const data = await createRealtimeSession(stationInformation);
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Session creation error:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
