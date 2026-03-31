import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authFetch } from "../utils/authFetch";

const ALL_COURSES = [
  "Java",
  "Python",
  "Machine Learning",
  "Artificial Intelligence",
  "DevOps",
  "Photography",
  "Drawing",
];

export default function Home() {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setEnrolledCourses([]);
      setLoading(false);
      return;
    }

    async function fetchEnrollments() {
      try {
        const res = await authFetch("/api/enrollments");

        if (!res.ok) throw new Error("Failed to fetch enrollments");

        const data = await res.json();

        const courseNames = (data || []).map((c) => c.course);

        setEnrolledCourses(courseNames);
      } catch (error) {
        console.error("Enrollment fetch error:", error);
        setEnrolledCourses([]);
      } finally {
        setLoading(false);
      }
    }

    fetchEnrollments();
  }, [user]);

  const enrollCourse = async (course) => {
    try {
      const res = await authFetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course }),
      });

      if (!res.ok) throw new Error("Enrollment failed");

      setEnrolledCourses((prev) => [...prev, course]);
    } catch (error) {
      console.error("Enrollment error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter']">

      {/* HERO */}
      <header className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
          Personalized Skill Assistant
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Select a course to begin your personalized learning journey.
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-6 space-y-16">

        {/* AVAILABLE COURSES */}
        <section>
          <h2 className="text-2xl font-medium text-gray-800 mb-8">
            Available Courses
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {ALL_COURSES.map((course) => {
              const isEnrolled = enrolledCourses.some(
                (c) => c.toLowerCase() === course.toLowerCase()
              );

              return (
                <div
                  key={course}
                  className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm
                             hover:shadow-md hover:border-blue-400 transition duration-300"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {course}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    Skill-based assessment followed by a personalized learning roadmap.
                  </p>

                  {!user ? (
                    <Link
                      to="/login"
                      className="mt-6 text-blue-600 font-medium text-sm block"
                    >
                      Login to enroll →
                    </Link>
                  ) : isEnrolled ? (
                    <Link
                      to={`/quiz/${course}`}
                      className="mt-6 text-blue-600 font-medium text-sm block"
                    >
                      Attempt Assessment →
                    </Link>
                  ) : (
                    <button
                      onClick={() => enrollCourse(course)}
                      className="mt-6 px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
                    >
                      Enroll
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ENROLLED COURSES */}
        {user && (
          <section>
            <h2 className="text-2xl font-medium text-gray-800 mb-8">
              Your Enrolled Courses
            </h2>

            {loading ? (
              <p className="text-gray-500 text-sm">Loading...</p>
            ) : enrolledCourses.length === 0 ? (
              <p className="text-gray-500 text-sm">
                No courses enrolled yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {enrolledCourses.map((course) => (
                  <div
                    key={course}
                    className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      {course}
                    </h3>

                    <div className="flex gap-6 text-sm font-medium">
                      <Link
                        to={`/quiz/${course}`}
                        className="text-blue-600 hover:underline"
                      >
                        Assessment
                      </Link>

                      <Link
                        to={`/roadmap/${course}`}
                        className="text-blue-600 hover:underline"
                      >
                        Roadmap
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

      </div>
    </div>
  );
}