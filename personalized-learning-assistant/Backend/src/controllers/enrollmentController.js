import User from "../models/user.js";

/*
  ENROLL IN A COURSE
  POST /api/enrollment
*/
export const enrollCourse = async (req, res) => {
  try {
    const { course } = req.body;

    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Initialize array if not present
    if (!user.enrolledCourses) {
      user.enrolledCourses = [];
    }

    // Prevent duplicate enrollments
    const alreadyEnrolled = user.enrolledCourses.find(
      (c) => c.course === course
    );

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    // Add course
    user.enrolledCourses.push({
      course,
      enrolledAt: new Date(),
    });

    await user.save();

    res.json({
      message: "Course enrolled successfully",
      enrolledCourses: user.enrolledCourses,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/*
  GET USER ENROLLED COURSES
  GET /api/enrollment
*/
export const getEnrollments = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Sort latest enrollments first
    const courses = (user.enrolledCourses || []).sort(
      (a, b) => new Date(b.enrolledAt) - new Date(a.enrolledAt)
    );

    res.json(courses);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};