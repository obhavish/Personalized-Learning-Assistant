import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../utils/authFetch";

export default function Assessments() {
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authFetch("/api/enrollments")
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setEnrolledCourses(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter']">
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-medium text-gray-800 mb-8">
          Available Assessments
        </h2>

        {loading ? (
          <p className="text-gray-500">Loading assessments...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm
                           hover:shadow-md transition duration-300"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {course.course}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  Attempt assessment for this enrolled course.
                </p>

                <button
                  onClick={() =>
                    navigate(`/quiz/${encodeURIComponent(course.course)}`)
                  }
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium
                             hover:bg-blue-700 transition duration-200"
                >
                  Attempt Assessment
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="text-center text-sm text-gray-500 py-8 border-t bg-white">
        © 2025 Personalized Skill Assistant. All rights reserved.
      </footer>
    </div>
  );
}
