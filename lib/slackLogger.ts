// In a new file, e.g., /lib/slackLogger.js

/**
 * Sends a structured log message to a Slack incoming webhook.
 * This is the core function that communicates with Slack.
 *
 * @param {object} params - The parameters for the Slack message.
 * @param {'info' | 'warn' | 'error'} params.level - The log level, which determines the message color.
 * @param {string} params.message - The main message to be displayed.
 * @param {object} [params.context={}] - An object containing additional key-value pairs for context.
 * @param {string} [params.endpoint='N/A'] - The name of the endpoint or service where the log originated.
 */
async function sendToSlack({ level, message, context = {}, endpoint = "N/A" }) {
  // BEST PRACTICE: Store your webhook URL in environment variables, not in code.
  const SLACK_WEBHOOK_URL =
    process.env.SLACK_WEBHOOK_URL

  if (!SLACK_WEBHOOK_URL.startsWith("https://hooks.slack.com")) {
    console.warn(
      "Slack webhook URL is missing or invalid. Skipping Slack notification."
    );
    return;
  }

  const colorMap = {
    error: "#ff0000", // Red
    warn: "#ffc107", // Yellow
    info: "#2e91ff", // Blue
  };

  const color = colorMap[level] || "#cccccc"; // Grey for other types

  // Sanitize context to prevent logging sensitive data.
  // For now, we'll just stringify it, but in a real app you might want to remove keys.
  const contextString =
    Object.keys(context).length > 0
      ? "```" + JSON.stringify(context, null, 2) + "```"
      : "";

  const payload = {
    attachments: [
      {
        color: color,
        blocks: [
          {
            type: "header",
            text: {
              type: "plain_text",
              text: `:${level === "error" ? "x" : level === "warn" ? "warning" : "information_source"}: ${level.toUpperCase()}: ${message}`,
              emoji: true,
            },
          },
          {
            type: "divider",
          },
          ...(contextString
            ? [
                {
                  type: "section",
                  text: {
                    type: "mrkdwn",
                    text: `*Context:*\n${contextString}`,
                  },
                },
              ]
            : []),
          {
            type: "context",
            elements: [
              {
                type: "mrkdwn",
                text: `*Endpoint:* ${endpoint} | *Timestamp:* ${new Date().toUTCString()}`,
              },
            ],
          },
        ],
      },
    ],
  };

  try {
    await fetch(SLACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("CRITICAL: Failed to send log to Slack.", error);
    console.error(
      "Original Log:",
      JSON.stringify({ level, message, context, endpoint })
    );
  }
}

/**
 * A flexible, universal logger for the application.
 * It logs to the console for standard server logs and sends a notification to Slack.
 *
 * @param {object} params - The log parameters.
 * @param {'info' | 'warn' | 'error'} params.level - The log level.
 * @param {string} params.message - The main log message.
 * @param {object} [params.context] - Additional data to log.
 * @param {string} [params.endpoint] - The endpoint or service name.
 */
export async function log({ level, message, context, endpoint }) {
  // Log to console for standard server logs (Vercel Logs, etc.)
  console[level](JSON.stringify({ level, message, endpoint, ...context }));

  // Asynchronously send the log to Slack.
  // We don't need to `await` this in most cases, unless it's a critical error
  // before the function exits, to avoid blocking the main thread.
  sendToSlack({ level, message, context, endpoint });
}

