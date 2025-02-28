export default async function getAssessment(id, conversation) {
  try {
    const response = await fetch("/api/assessment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, conversation }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("Assessment Result:", data);
    return data;
  } catch (error) {
    console.error("Request failed:", error);
      throw error;
  }
}
