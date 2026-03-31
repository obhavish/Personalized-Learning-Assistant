import Groq from "groq-sdk";

export async function generateAgenticInsights(attempts) {
  if (!process.env.GROQ_API_KEY) {
    return [
      "AI insights unavailable. Continue practicing assessments.",
    ];
  }

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  if (!attempts.length) {
    return ["Take assessments to receive personalized insights."];
  }

  let topicMap = {};

  attempts.forEach((attempt) => {
    if (attempt.topicFrequency) {
      Object.entries(attempt.topicFrequency).forEach(([topic, count]) => {
        topicMap[topic] = (topicMap[topic] || 0) + count;
      });
    }
  });

  const sortedTopics = Object.entries(topicMap)
    .sort((a, b) => b[1] - a[1]);

  const weakTopics = sortedTopics.slice(0, 5).map(([t]) => t);
  const strongTopics = sortedTopics.slice(-2).map(([t]) => t);

  const summary = attempts.slice(0, 5).map(a =>
    `${a.course}: ${a.score}/${a.total} (${a.level})`
  ).join("\n");

  const prompt = `
You are an intelligent learning coach.

Performance:
${summary}

Weak Topics:
${weakTopics.join(", ")}

Strong Topics:
${strongTopics.join(", ")}

Return JSON:
{
  "insights": [
    "Insight 1",
    "Insight 2",
    "Insight 3"
  ]
}
`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
    });

    const text = response.choices?.[0]?.message?.content || "";

    const match = text.match(/\{[\s\S]*\}/);

    if (!match) throw new Error("Invalid JSON");

    const parsed = JSON.parse(match[0]);

    return parsed.insights || [];

  } catch (error) {
    console.error("AI error:", error.message);

    if (!weakTopics.length) {
  return [
    "Great job! You performed well across most topics.",
    "Try attempting more advanced questions to strengthen your skills.",
    "Maintain consistency to continue improving."
  ];
}

return [
  `Focus on improving: ${weakTopics.join(", ")}`,
  "Revise fundamentals and practice targeted questions.",
  `Solve at least 5 problems on ${weakTopics[0]} and related concepts.`,
];
  }
}