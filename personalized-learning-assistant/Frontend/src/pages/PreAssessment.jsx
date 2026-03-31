import { useParams, useNavigate } from "react-router-dom";

export default function PreAssessment() {
  const { course } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter'] flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl border border-gray-200 shadow-md px-10 py-14 text-center">
        
        {/* Course Title */}
        <h2 className="text-sm uppercase tracking-wide text-blue-600 font-semibold mb-3">
          {course} Assessment
        </h2>

        {/* Main Message */}
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6 leading-snug">
          To provide accurate recommendations, let us assess your current skill level.
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          This short assessment consists of carefully designed questions ranging
          from basic to advanced difficulty. Your responses will help us
          personalize a learning roadmap aligned with your current knowledge.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => navigate(`/quiz/${course}`)}
          className="px-10 py-3 bg-blue-600 text-white rounded-lg font-medium
                     hover:bg-blue-700 transition duration-200"
        >
          Begin Assessment
        </button>

        {/* Secondary Note */}
        <p className="text-sm text-gray-500 mt-8">
          Estimated time: 5–7 minutes
        </p>
      </div>
    </div>
  );
}
