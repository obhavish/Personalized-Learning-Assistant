import AssessmentAttempt from "../models/AssessmentAttempt.js";
import { predictSkillLevel } from "../services/mlService.js";
import { generateAgenticInsights } from "../services/agenticInsightService.js";

export const calculateScore = async (req, res) => {
  try {
    const {
      score,
      total,
      course,
      wrongTopics = [],
      topicFrequency = {},
    } = req.body;

    if (!course || score === undefined || total === undefined) {
      return res.status(400).json({ message: "Invalid score payload" });
    }

    const userId = req.user?._id;

    const safeScore = Math.min(score, total);
    const percentage = (safeScore / total) * 100;

    let level = "Beginner";

    try {
      level = await predictSkillLevel(percentage);
    } catch (err) {
      console.error("ML prediction failed:", err.message);
    }

    const normalizedCourse = course.toLowerCase();

    let insights = [];

    if (userId) {
      try {
        // ✅ Fetch previous attempts (lean for performance)
        const previousAttempts = await AssessmentAttempt
          .find({ userId })
          .lean();

        // ✅ Combine attempts
        const allAttempts = [
          ...previousAttempts,
          {
            course: normalizedCourse,
            score: safeScore,
            total,
            level,
            topicFrequency,
          },
        ];

        // ✅ Generate insights ONCE
        insights = await generateAgenticInsights(allAttempts);

      } catch (err) {
        console.error("Insight generation failed:", err.message);

        insights = [
          "Focus on improving weak topics.",
          "Practice consistently to improve performance.",
          "Revise fundamentals before moving to advanced topics.",
        ];
      }

      // ✅ Save attempt
      await AssessmentAttempt.create({
        userId,
        course: normalizedCourse,
        score: safeScore,
        total,
        level,
        wrongTopics,
        topicFrequency,
        insights,
      });
    }

    res.json({ level });

  } catch (error) {
    console.error("Score calculation error:", error);
    res.status(500).json({ message: "Failed to calculate score" });
  }
};