import { NextRequest, NextResponse } from "next/server";
import { runFullAssessment } from "@/lib/assessment-logic";
import { log } from "@/lib/slackLogger";
import { nanoid } from "nanoid";

const ENDPOINT_NAME = "/api/assessment/station-assessment";

const BACKGROUND_FUNCTION_URL = `${process.env.URL || "http://localhost:3000"}/api/station-assessment-background`;

const STATION_TIME_IN_MS = 10000;

export async function POST(req: NextRequest) {
  const startTime = performance.now();
  const request_id = `request_${nanoid(10)}`;
  let payload;


  try {
    payload = await req.json();
    console.log("Data sent for single station assessment: ", payload);

    // Add the unique request_id to the payload for end-to-end tracking
    const payloadWithId = { ...payload, request_id };

    // Create a timeout promise that rejects after 10 seconds
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), STATION_TIME_IN_MS)
    );

    /* @ts-ignore */
    const {id} = await Promise.race([
      runFullAssessment(payloadWithId, "entry_point_station"), 
      timeoutPromise,
    ]);

    // If we are here, it means runFullAssessment finished in time
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    await log({
      level: "info",
      message: `Successfully completed assessment for station: ${payload.station}`,
      context: {
        request_id,
        userId: payload.user,
        stationId: payload.station,
        sessionId: id,
        totalDurationSeconds: totalDuration,
        executionPath: "primary",
      },
      endpoint: ENDPOINT_NAME,
    });

    console.log("station result processed in normal route : ", {sessionId: id});
    return NextResponse.json({id, status: "processed"}, { status: 201 });
  } catch (error) {
    // Check if the error is our specific timeout error
    if (error.message === "Timeout") {
      console.log(
        `OpenAI call exceeded 10s for request: ${request_id}. Delegating to background function.`
      );

      const payloadWithId = { ...payload, request_id };

      // Delegate to background function. Fire and forget.
      fetch(BACKGROUND_FUNCTION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payloadWithId),
      });

      const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);

      await log({
        level: "info",
        message: `Delegated slow assessment to background function for station: ${payload.station}`,
        context: {
          request_id,
          userId: payload.user,
          stationId: payload.station,
          totalDurationSeconds: totalDuration,
          executionPath: "delegated_to_background",
        },
        endpoint: ENDPOINT_NAME,
      });

      // Inform the client that the request is being handled in the background
      return NextResponse.json(
        {
          message: "Processing in background due to high load.",
          status: "delegated",
        },
        { status: 202 }
      );
    }

    // --- Handle other, unexpected errors ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    const userId = payload?.user || "Unknown";
    const stationId = payload?.station || "Unknown";

    await log({
      level: "error",
      message: `Error during single station assessment for station: ${stationId}`,
      context: {
        request_id,
        userId: userId,
        stationId: stationId,
        errorMessage: error.message,
        errorStack: error.stack,
        totalDurationSeconds: totalDuration,
      },
      endpoint: ENDPOINT_NAME,
    });

    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}

export const config = {
  path: "/api/assessment/station-assessment",
};
