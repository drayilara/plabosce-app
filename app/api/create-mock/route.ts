import { NextRequest, NextResponse } from "next/server";
import{createMockStations} from "@/lib/db/prod";

export async function POST(req: NextRequest) {
  try {
    const {stations, mockId} = await req.json();
    const mockStations = await createMockStations(stations, mockId);

    return NextResponse.json({ mockStations }, { status: 200 });

  } catch (error) {
    console.error("Mock creation error", error);
    return NextResponse.json({ error: "Failed to create mock" }, { status: 500 });
  }
}
