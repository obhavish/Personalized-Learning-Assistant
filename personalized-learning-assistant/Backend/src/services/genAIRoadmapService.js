import Groq from "groq-sdk";

let groqClient = null;

function getGroqClient() {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY not loaded");
  }

  if (!groqClient) {
    groqClient = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }

  return groqClient;
}

export async function generateRoadmap(course, level) {
  const groq = getGroqClient();

  const prompt = `
You are a STRICT JSON API.

RULES (NO EXCEPTIONS):
- Output ONLY valid JSON
- NO markdown
- NO explanations
- NO extra text

TASK:
Generate a structured learning roadmap for:
Course: ${course}
Level: ${level}

FORMAT (STRICT):

{
  "course": "${course}",
  "level": "${level}",
  "sections": [
    {
      "title": "Section title",
      "topics": [
        "Topic 1",
        "Topic 2",
        "Topic 3"
      ]
    }
  ]
}

REQUIREMENTS:
- Generate 4 to 6 sections
- Each section must have 3 to 5 topics
- Topics must be concise and skill-focused
- Difficulty must match the level (${level})
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.5,
  });

  const text = completion.choices[0].message.content;

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Invalid AI response");
  }

  return JSON.parse(jsonMatch[0]);
}

