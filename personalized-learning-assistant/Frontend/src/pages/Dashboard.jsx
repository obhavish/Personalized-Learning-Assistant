import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../utils/authFetch";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();

  const [assessments, setAssessments] = useState([]);
  const [weeklyActivity, setWeeklyActivity] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    async function loadDashboard() {
      try {
        const res = await authFetch("/api/dashboard");
        const data = await res.json();

        setAssessments(data.assessments || []);
        setWeeklyActivity(data.weeklyActivity || []);
        setInsights(data.insights || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter']">
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* ---------------- ASSESSMENT HISTORY ---------------- */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Assessment History
          </h2>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-sm font-medium text-gray-600">
                    Course
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-600">
                    Score
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-600">
                    Level
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-600">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {assessments.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-6 text-center text-gray-500">
                      No assessments taken yet
                    </td>
                  </tr>
                ) : (
                  assessments.map((a, i) => (
                    <tr key={i} className="border-b last:border-none">
                      <td className="px-6 py-4 capitalize">{a.course}</td>
                      <td className="px-6 py-4">{a.score}/{a.total}</td>
                      <td className="px-6 py-4">{a.level}</td>
                      <td className="px-6 py-4">{a.date}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>


        {/* ---------------- WEEKLY LEARNING ACTIVITY ---------------- */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Weekly Learning Activity
          </h2>

          {weeklyActivity.length === 0 ? (
            <p className="text-gray-500">
              No learning activity recorded yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {weeklyActivity.map((courseData) => (
                <div
                  key={courseData.course}
                  className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
                >
                  <h3 className="text-lg font-medium text-gray-900 mb-4 capitalize">
                    {courseData.course}
                  </h3>

                  <div className="w-full h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={courseData.history}>
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="score"
                          stroke="#2563eb"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                </div>
              ))}

            </div>
          )}
        </section>


        {/* ---------------- PERSONALIZED INSIGHTS ---------------- */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Personalized Insights
          </h2>

          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-gray-800"
              >
                {insight}
              </div>
            ))}
          </div>
        </section>

      </div>

      <footer className="text-center text-sm text-gray-500 py-8 border-t bg-white">
        © 2025 Personalized Skill Assistant. All rights reserved.
      </footer>
    </div>
  );
}