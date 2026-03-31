import express from "express";
import cors from "cors";

import assessmentRoutes from "./routes/assessmentRoutes.js";
import scoreRoutes from "./routes/scoreRoutes.js";
import { getRoadmap } from "./controllers/roadmapController.js";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/roadmap", roadmapRoutes);
// Existing APIs
app.use("/api/assessment", assessmentRoutes);
app.use("/api/score", scoreRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/auth", authRoutes);
// 🚨 THIS LINE MUST EXIST
app.get("/api/roadmap/:course", getRoadmap);
app.use("/api/dashboard", dashboardRoutes);
export default app;
