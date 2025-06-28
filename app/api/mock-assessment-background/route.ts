import { NextRequest, NextResponse } from "next/server";
import { runFullMockAssessment } from "@/lib/mock-assessment-logic";
import { log } from "@/lib/slackLogger";
import { createClient } from "@supabase/supabase-js";
import sendHtmlMail from "@/lib/sendHtmlMail";
import { EMAIL_SENDER } from "@/lib/constants";

const supabaseAdmin = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const ENDPOINT_NAME = "/api/mock-assessment-background";

export async function POST(req: NextRequest) {
  const startTime = performance.now();
  let payload;

  try {
    payload = await req.json();
    const { request_id, data } = payload;
    const batchUserId = data?.[0]?.user || "Unknown";
    const batchMockId = data?.[0]?.mock || "Unknown";
    
    console.log(`Background function processing started for request: ${request_id}`);

    // Execute the full assessment using the shared logic
    const { successCount, failureCount } = await runFullMockAssessment(data, request_id);

    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    
    // Log final success summary
    log({
      level: failureCount > 0 ? "warn" : "info",
      message: `Successfully completed BACKGROUND mock assessment. ${successCount}/${data.length} stations succeeded.`,
      context: {
        request_id,
        userId: batchUserId,
        mockId: batchMockId,
        successCount,
        failureCount,
        totalDurationSeconds: totalDuration,
        executionPath: "background",
      },
      endpoint: ENDPOINT_NAME,
    });

     const { data: userData } = await supabaseAdmin
        .from("users")
        .select("email")
        .eq("id", batchUserId)
        .single();

    const {email} = userData;

    const resultUrl = `${process.env.BASE_URL}/mocks/result/${batchMockId}`

    const emailPayload = {
        from: EMAIL_SENDER,
        to: email,
        subject: "Plabosce - we have processed your mock",
        html: generateAssessmentCompleteHtml(resultUrl)
    }

    await sendHtmlMail(emailPayload)

    console.log("Completed process in background")
    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    const request_id = payload?.request_id || "Unknown";

    await log({
      level: "error",
      message: "Catastrophic error in BACKGROUND mock assessment.",
      context: {
        request_id,
        errorMessage: error.message,
        errorStack: error.stack,
        totalDurationSeconds: totalDuration
      },
      endpoint: ENDPOINT_NAME,
    });
    
    return NextResponse.json({ error: "Failed to complete background assessment" }, { status: 500 });
  }
}



function generateAssessmentCompleteHtml(resultsLink) {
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
                  <p>We have successfully completed the assessment for  of your mock!</p>
                  <p>Your results are now available. You can view it by clicking the button below:</p>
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