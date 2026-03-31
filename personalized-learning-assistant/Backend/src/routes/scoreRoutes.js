import express from "express";
import { calculateScore } from "../controllers/scoreController.js";
import { protectOptional } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit assessment score (login optional)
router.post("/", protectOptional, calculateScore);

export default router;