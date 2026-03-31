import { useNavigate } from "react-router-dom";

const courses = [
  "Java",
  "Python",
  "Machine Learning",
  "Artificial Intelligence",
  "DevOps",
  "Photography",
  "Drawing"
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter']">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
          Personalized Skill Assistant
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Select a course to begin your personalized learning journey.
        </p>
      </header>

      {/* Courses Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-medium text-gray-800 mb-8">
          Available Courses
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course}
              onClick={() => navigate(`/pre-assessment/${course}`)}
              className="cursor-pointer bg-white rounded-xl border border-gray-200 p-6 shadow-sm
                         hover:shadow-md hover:border-blue-400 transition duration-300"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {course}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Skill-based assessment followed by a personalized learning roadmap.
              </p>

              <div className="mt-6 text-blue-600 font-medium text-sm">
                Select course →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-8 border-t bg-white">
        © 2025 Personalized Skill Assistant. All rights reserved.
      </footer>
    </div>
  );
}
