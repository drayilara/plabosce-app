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

  // The text property contains the optimized JSON string
  const sessionJsonString = outputTextItem.text.trim();

  // Parse the optimized JSON string (with keys d, s, str, w)
  const optimizedSessionData = JSON.parse(sessionJsonString);

  // --- TRANSFORMATION STEP ---
  // This block converts the optimized data back to the format the UI expects.
  // It acts as an adapter, so only this function needs to know about the new keys.

  if (!optimizedSessionData || !Array.isArray(optimizedSessionData.domains)) {
    throw new Error(
      "Parsed session data from AI is missing the 'domains' array."
    );
  }

  // Use .map() to create a new array with the original keys
  const remappedDomains = optimizedSessionData.domains.map(
    (domainWithNewKeys) => ({
      domain: domainWithNewKeys.d, // map 'd' back to 'domain'
      score: domainWithNewKeys.s, // map 's' back to 'score'
      strengths: domainWithNewKeys.str, // map 'str' back to 'strengths'
      weaknesses: domainWithNewKeys.w, // map 'w' back to 'weaknesses'
    })
  );

  // Construct the final object with the old keys, as required by the UI
  const finalSessionData = {
    domains: remappedDomains,
  };

  console.log({finalSessionData})

  return finalSessionData;
}