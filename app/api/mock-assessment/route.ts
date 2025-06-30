import { NextRequest, NextResponse } from "next/server";
import { cacheMock } from "@/lib/db/prod";
import { log } from "@/lib/slackLogger";
import { nanoid } from "nanoid";
import { createClient } from '@supabase/supabase-js';
import { runFullMockAssessment } from "@/lib/mock-assessment-logic";

const ENDPOINT_NAME = "/api/mock-assessment";

const BACKGROUND_FUNCTION_URL = `${process.env.URL || "http://localhost:3000"}/api/mock-assessment-background`;

const DELEGATION_TIME_IN_MS = 10000;

const supabase = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  const startTime = performance.now();
  const request_id = `request_${nanoid(10)}`;
  let payload;

  try {
    payload = await req.json();

    const batchUserId = payload?.[0]?.user || "Unknown";
    const batchMockId = payload?.[0]?.mock || "Unknown";

    // --- Initial validation and caching ---
    if (!Array.isArray(payload) || payload.length === 0) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    await cacheMock({ db: supabase, userId: batchUserId, success: false, mock: payload, mockId: batchMockId });

    // --- Race condition ---
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), DELEGATION_TIME_IN_MS));

    const result = await Promise.race([
      runFullMockAssessment(payload, request_id),
      timeoutPromise,
    ]);

    // --- If primary function finishes in time ---
    const { successCount, failureCount } = result as { successCount: number; failureCount: number };
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    
    log({
      level: failureCount > 0 ? "warn" : "info",
      message: `Mock batch process finished in primary function. ${successCount}/${payload.length} succeeded.`,
      context: { request_id, userId: batchUserId, mockId: batchMockId, successCount, failureCount, totalDurationSeconds: totalDuration, executionPath: "primary" },
      endpoint: ENDPOINT_NAME,
    });

    console.log("Completed process in entry")
    return NextResponse.json({ status: "processed", successCount, failureCount }, { status: 200 });

  } catch (error) {
    // --- Handle timeout or other catastrophic errors ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    const batchUserId = payload?.[0]?.user || "Unknown";
    const batchMockId = payload?.[0]?.mock || "Unknown";

    if (error.message === "Timeout") {
      console.log(`Mock processing exceeded 15s for request: ${request_id}. Delegating to background function.`);
      
      // Delegate to background function. Fire and forget.
      fetch(BACKGROUND_FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request_id, data: payload }),
      });
      
      log({
          level: "info",
          message: `Delegated slow mock assessment to background function.`,
          context: { request_id, userId: batchUserId, mockId: batchMockId, totalDurationSeconds: totalDuration, executionPath: "delegated_to_background" },
          endpoint: ENDPOINT_NAME,
      });

      // Inform the client that the request is being handled in the background
      return NextResponse.json({ message: "Processing in background due to high load.", status: "delegated" }, { status: 202 });
    }

    // Handle other, unexpected errors
    log({
      level: "error",
      message: "Catastrophic error in mock assessment endpoint",
      context: { request_id, userId: batchUserId, mockId: batchMockId, errorMessage: error.message, errorStack: error.stack, totalDurationSeconds: totalDuration },
      endpoint: ENDPOINT_NAME,
    });

    return NextResponse.json({ error: "Failed to complete assessment" }, { status: 500 });
  }
}
