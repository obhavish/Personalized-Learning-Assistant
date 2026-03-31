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

// ✅ Validate + normalize AI response
function validateQuestions(data) {
  if (!data.questions || !Array.isArray(data.questions)) return [];

  return data.questions.map((q) => {
    return {
      question: q.question || "Invalid question",
      options:
        Array.isArray(q.options) && q.options.length === 4
          ? q.options
          : ["Option A", "Option B", "Option C", "Option D"],

      // Ensure answer is A/B/C/D
      answer: ["A", "B", "C", "D"].includes(q.answer) ? q.answer : "A",

      // 🔥 IMPORTANT: ensure topic always exists
      topic: q.topic || "General",
    };
  });
}

// ✅ MAIN FUNCTION
export const generateAssessmentWithAI = async (course) => {
  try {
    const groq = getGroqClient();

    const prompt = `
Generate exactly 5 multiple choice questions for: ${course}

Rules:
- Each question must have exactly 4 options
- Provide correct answer as ONLY: "A", "B", "C", or "D"
- Assign a topic to each question (e.g., Basics, OOP, Arrays, etc.)
- Ensure topics are meaningful and relevant
- Avoid duplicate questions
- Mix difficulty levels

STRICT OUTPUT:
- Return ONLY JSON
- No explanation
- No markdown

FORMAT:
{
  "questions": [
    {
      "question": "string",
      "options": ["A option", "B option", "C option", "D option"],
      "answer": "A",
      "topic": "string"
    }
  ]
}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    });

    const text = completion.choices?.[0]?.message?.content || "";

    // ✅ Extract JSON safely
    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("Invalid AI response format");
    }

    const parsed = JSON.parse(jsonMatch[0]);

    // ✅ Validate output
    const questions = validateQuestions(parsed);

    if (questions.length === 0) {
      throw new Error("Empty questions from AI");
    }

    return questions;

  } catch (error) {
    console.error("GenAI error:", error.message);

    // 🔥 SAFE FALLBACK (VERY IMPORTANT)
    return [
      {
        question: "Fallback question: What is programming?",
        options: [
          "Writing code",
          "Cooking",
          "Driving",
          "Sleeping"
        ],
        answer: "A",
        topic: "Basics",
      },
      {
        question: "Fallback: What is a variable?",
        options: [
          "Storage for data",
          "A loop",
          "A function",
          "A class"
        ],
        answer: "A",
        topic: "Basics",
      },
      {
        question: "Fallback: What is OOP?",
        options: [
          "Object Oriented Programming",
          "Operating System",
          "Output Process",
          "None"
        ],
        answer: "A",
        topic: "OOP",
      },
      {
        question: "Fallback: What is array?",
        options: [
          "Collection of elements",
          "Single value",
          "Function",
          "Loop"
        ],
        answer: "A",
        topic: "Data Structures",
      },
      {
        question: "Fallback: What is function?",
        options: [
          "Reusable block of code",
          "Variable",
          "Loop",
          "Condition"
        ],
        answer: "A",
        topic: "Functions",
      }
    ];
  }
};