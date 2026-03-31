import AssessmentAttempt from "../models/AssessmentAttempt.js";

export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user._id;

    const attempts = await AssessmentAttempt.find({ userId })
      .sort({ createdAt: -1 });

    const assessments = attempts.map((a) => ({
      course: a.course,
      score: a.score,
      total: a.total,
      level: a.level,
      date: a.createdAt.toISOString().split("T")[0],
    }));

    const weeklyMap = {};

    attempts.forEach((a) => {
      if (!weeklyMap[a.course]) {
        weeklyMap[a.course] = [];
      }

      weeklyMap[a.course].push({
        date: a.createdAt.toISOString().split("T")[0],
        score: a.score,
      });
    });

    const weeklyActivity = Object.keys(weeklyMap).map((course) => ({
      course,
      history: weeklyMap[course].reverse(),
    }));

    // ✅ Use STORED insights (NO AI call here)
    const insights =
      attempts.length > 0 ? attempts[0].insights || [] : [];

    res.json({
      assessments,
      weeklyActivity,
      insights,
    });

  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Failed to load dashboard data" });
  }
};