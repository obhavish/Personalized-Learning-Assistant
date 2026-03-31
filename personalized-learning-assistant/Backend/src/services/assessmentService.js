import { generateAssessmentWithAI } from "./genAIService.js";

// ✅ Export name MUST match controller import
export const generateAssessment = async (course) => {
  const questions = await generateAssessmentWithAI(course);

  return {
    course,
    questions,
  };
};
