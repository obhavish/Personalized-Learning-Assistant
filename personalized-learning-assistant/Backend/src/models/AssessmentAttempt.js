import mongoose from "mongoose";

const assessmentAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    course: String,
    score: Number,
    total: Number,
    level: String,

    wrongTopics: [String],
    topicFrequency: Object,

    insights: [String],
  },
  { timestamps: true } // ✅ better than manual createdAt
);

export default mongoose.model("AssessmentAttempt", assessmentAttemptSchema);