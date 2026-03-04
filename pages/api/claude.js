export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { messages, system } = req.body;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1024,
        system,
        messages,
      }),
    });

    const data = await response.json();
    const text = data.content?.filter((b) => b.type === "text").map((b) => b.text).join("") || "No response.";
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ text: `Error: ${e.message}` });
  }
}
