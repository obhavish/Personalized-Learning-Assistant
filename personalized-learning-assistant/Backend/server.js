import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

// ROUTES
import authRoutes from "./src/routes/authRoutes.js";
import assessmentRoutes from "./src/routes/assessmentRoutes.js";
import scoreRoutes from "./src/routes/scoreRoutes.js";
import enrollmentRoutes from "./src/routes/enrollmentRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load environment variables FIRST
dotenv.config({ path: path.join(__dirname, ".env") });

// ✅ Confirm key
console.log("Groq Key Loaded:", !!process.env.GROQ_API_KEY);

// ✅ Connect DB
connectDB();

// ✅ Register ALL API routes
app.use("/api/auth", authRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/score", scoreRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
