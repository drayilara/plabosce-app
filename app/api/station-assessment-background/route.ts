import { NextRequest, NextResponse } from "next/server";
import { runFullAssessment } from "@/lib/assessment-logic"; // Import the reusable function
import { log } from "@/lib/slackLogger";
import { createClient } from "@supabase/supabase-js";
import sendHtmlMail from "@/lib/sendHtmlMail";
import { EMAIL_SENDER } from "@/lib/constants";

const ENDPOINT_NAME = "/api/assessment/station-assessment-background";


const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  const startTime = performance.now();
  let payload;

  try {
        payload = await req.json();

    const { station, user, request_id } = payload;


    const { id } = await runFullAssessment(payload, "bg_function_station");

    const { data: stationData } = await supabaseAdmin
        .from("stations")
        .select("station_name")
        .eq("station_id", station)
        .single();

    const { data: userData } = await supabaseAdmin
        .from("users")
        .select("email")
        .eq("id", user)
        .single();

    const {station_name} = stationData;

    const {email} = userData;

    const resultUrl = `${process.env.BASE_URL}/results/${id}?isMockStation=false&station=${station}`;

    const html =  generateAssessmentCompleteHtml(station_name, resultUrl)

    const subject = "We have completed your assessment";

    await sendHtmlMail({from: EMAIL_SENDER, to: email, subject, html});

    // Log success for monitoring purposes
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    await log({
      level: "info",
      message: `Successfully completed BACKGROUND assessment for station: ${station}`,
      context: {
        request_id,
        userId: user,
        stationId: station,
        sessionId: id,
        totalDurationSeconds: totalDuration,
        executionPath: "background",
      },
      endpoint: ENDPOINT_NAME,
    });


    console.log("station result processed in background: ", id)
    return NextResponse.json({ success: true, sessionId: id }, { status: 200 });
  } catch (error) {
    // --- Error Handling and Logging for the background task ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    const userId = payload?.user || "Unknown";
    const stationId = payload?.station || "Unknown";
    const request_id = payload?.request_id || "Unknown";

    await log({
      level: "error",
      message: `Error during BACKGROUND single station assessment for station: ${stationId}`,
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

    // Return an error status. This won't go to the client but is good for monitoring.
    return NextResponse.json(
      { error: "Failed to complete background assessment" },
      { status: 500 }
    );
  }
}


function generateAssessmentCompleteHtml(stationName, resultsLink) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-g">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Assessment Complete</title>
      <style>
        /* Basic styles for email client compatibility */
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
        }
        .container {
          padding: 20px;
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 8px;
        }
        .header {
          padding: 20px;
          text-align: center;
          background-color: #4A90E2;
          color: #ffffff;
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
        }
        .content {
          padding: 30px 20px;
          color: #333333;
          line-height: 1.6;
        }
        .button {
          display: inline-block;
          padding: 12px 25px;
          margin-top: 20px;
          background-color: #4A90E2;
          color: #ffffff;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
        }
        .footer {
          margin-top: 20px;
          text-align: center;
          font-size: 12px;
          color: #777777;
        }
      </style>
    </head>
    <body>
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f4f4;">
        <tr>
          <td align="center">
            <table class="container" width="100%" border="0" cellspacing="0" cellpadding="0">
              <!-- Header Section -->
              <tr>
                <td class="header">
                  <h1>Assessment Complete!</h1>
                </td>
              </tr>
              <!-- Content Section -->
              <tr>
                <td class="content">
                  <p>Hello,</p>
                  <p>We have successfully completed the assessment for  <strong>${stationName}</strong>.</p>
                  <p>Your results are now available. You can view them by clicking the button below:</p>
                  <div style="text-align: center;">
                    <a href="${resultsLink}" class="button" style="color: #ffffff;">View My Results</a>
                  </div>
                  <p>If the button above does not work, please copy and paste the following link into your web browser:</p>
                  <p style="word-break: break-all; color: #555555;">${resultsLink}</p>
                  <p>Keep practicising.</p>
                  <p>Best regards,<br>The Plabosce team</p>
                </td>
              </tr>
              <!-- Footer Section -->
              <tr>
                <td class="footer">
                  <p>&copy; ${new Date().getFullYear()} Plabosce. All rights reserved.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}