import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getAssessment,
  getLastAssessmentAttempt,
} from "../controllers/assessmentController.js";

const router = express.Router();

// ⚠️ IMPORTANT: more specific route FIRST
router.get("/last/:course", protect, getLastAssessmentAttempt);

// Quiz questions
router.get("/:course", getAssessment);

export default router;
