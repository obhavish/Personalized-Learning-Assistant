import User from "../models/user.js";
import AssessmentAttempt from "../models/AssessmentAttempt.js";
import { generateAssessment } from "../services/assessmentService.js";

// ✅ Fetch quiz questions (used by Quiz.jsx)
export const getAssessment = async (req, res) => {
  try {
    const course = req.params.course.toLowerCase();
    
    if (!course) {
      return res.status(400).json({ message: "Course is required" });
    }

    const assessment = await generateAssessment(course);

    res.json(assessment);
  } catch (error) {
    console.error("Assessment generation error:", error);
    res.status(500).json({ message: "Failed to generate assessment" });
  }
};

// ✅ Get enrolled courses (used by Assessments & Dashboard)
export const getEnrollments = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.enrolledCourses);
  } catch (error) {
    console.error("Enrollment fetch error:", error);
    res.status(500).json({ message: "Failed to fetch enrollments" });
  }
};

// ✅ Get last assessment attempt (used by Roadmap & Dashboard)
export const getLastAssessmentAttempt = async (req, res) => {
  try {
    const { course } = req.params;
    const userId = req.user._id;

    if (!course) {
      return res.status(400).json({ message: "Course is required" });
    }

    const lastAttempt = await AssessmentAttempt.findOne({
      userId,
      course,
    }).sort({ createdAt: -1 });

    if (!lastAttempt) {
      return res.status(404).json({
        message: "No assessment attempt found",
      });
    }

    res.json({
      course: lastAttempt.course,
      score: lastAttempt.score,
      total: lastAttempt.total,
      level: lastAttempt.level,
    });
  } catch (error) {
    console.error("Last attempt fetch error:", error);
    res.status(500).json({ message: "Failed to fetch last attempt" });
  }
};
