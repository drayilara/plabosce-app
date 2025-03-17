
export default function extractSessionData(apiResponse) {
  // If `apiResponse` is a string, parse it to JSON first
  let parsed;
  if (typeof apiResponse === "string") {
    parsed = JSON.parse(apiResponse);
  } else {
    parsed = apiResponse; // already parsed
  }

  // In the "output" array, find the item of type "message"
  const messageOutput = parsed.output?.find((o) => o.type === "message");
  if (!messageOutput) {
    throw new Error('No "message" object found in the "output" array.');
  }

  // Inside the content array, find the item with `type === 'output_text'`
  const outputTextItem = messageOutput.content?.find(
    (c) => c.type === "output_text"
  );
  if (!outputTextItem) {
    throw new Error('No "output_text" found in the message content.');
  }

  // The text property contains a JSON string we need to parse
  const sessionJsonString = outputTextItem.text.trim();

  // Now parse that JSON string to get your actual "domains" data
  const sessionData = JSON.parse(sessionJsonString);

  return sessionData;
}


