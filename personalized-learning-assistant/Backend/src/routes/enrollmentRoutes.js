import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/user.js";

const router = express.Router();

/**
 * POST /api/enrollments
 * Enroll logged-in user into a course
 */
router.post("/", protect, async (req, res) => {
  try {
    const { course } = req.body;

    if (!course) {
      return res.status(400).json({ message: "Course is required" });
    }

    const normalizedCourse = course.toLowerCase();

    // Prevent duplicate enrollment
    const alreadyEnrolled = req.user.enrolledCourses.some(
      (c) => c.course === normalizedCourse
    );

    if (alreadyEnrolled) {
      return res
        .status(400)
        .json({ message: "Already enrolled in this course" });
    }

    req.user.enrolledCourses.push({
      course: normalizedCourse,
      enrolledAt: new Date(),
    });

    await req.user.save();

    res.json(req.user.enrolledCourses);

  } catch (error) {
    console.error("Enrollment error:", error);
    res.status(500).json({ message: "Failed to enroll in course" });
  }
});


/**
 * GET /api/enrollments
 * Fetch logged-in user's enrollments
 */
router.get("/", protect, async (req, res) => {
  try {
    res.json(req.user.enrolledCourses || []);
  } catch (error) {
    console.error("Fetch enrollments error:", error);
    res.status(500).json({ message: "Failed to fetch enrollments" });
  }
});

export default router;