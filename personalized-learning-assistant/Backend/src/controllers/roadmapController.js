import { generateRoadmap } from "../services/genAIRoadmapService.js";

export async function getRoadmap(req, res) {
  try {
    const { course } = req.params;
    const { level } = req.query;

    if (!course || !level) {
      return res.status(400).json({
        error: "Course and level are required",
      });
    }

    const roadmap = await generateRoadmap(course, level);
res.json(roadmap);

  } catch (error) {
    console.error("Roadmap Error:", error.message);
    res.status(500).json({
      error: "Failed to generate roadmap",
    });
  }
}
