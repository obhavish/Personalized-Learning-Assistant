import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Quiz() {
  const { course } = useParams();
  const navigate = useNavigate();

  const normalizedCourse = course.toLowerCase();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    fetch(`/api/assessment/${normalizedCourse}`)
      .then((res) => res.json())
      .then((data) => setQuestions(data.questions))
      .catch(console.error);
  }, [normalizedCourse]);

  const indexToLetter = (index) => ["A", "B", "C", "D"][index];

  const handleNext = async () => {
  // Save selected answer
  const updatedAnswers = [...answers];
  updatedAnswers[current] = selected;
  setAnswers(updatedAnswers);

  // 👉 Move to next question FIRST (fix navigation issue)
  if (current < questions.length - 1) {
    setSelected(null);
    setCurrent((prev) => prev + 1);
    return;
  }

  // ================= FINAL SUBMISSION =================

  let finalScore = 0;
  const wrongTopics = [];
  const topicFrequency = {};

  updatedAnswers.forEach((ans, index) => {
    const q = questions[index];
    const selectedLetter = indexToLetter(ans);

    if (selectedLetter === q.answer) {
      finalScore++;
    } else {
      if (q.topic) {
        wrongTopics.push(q.topic);
        topicFrequency[q.topic] =
          (topicFrequency[q.topic] || 0) + 1;
      }
    }
  });

  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch("/api/score", {
    method: "POST",
    headers,
    body: JSON.stringify({
      course: normalizedCourse,
      score: finalScore,
      total: questions.length,
      wrongTopics,
      topicFrequency,
    }),
  });

  const data = await res.json();

  const roadmapPayload = {
    course: normalizedCourse,
    score: finalScore,
    total: questions.length,
    level: data.level,
  };

  if (!token) {
    localStorage.setItem("pendingResult", JSON.stringify(roadmapPayload));
    navigate("/login");
    return;
  }

  localStorage.removeItem("pendingResult");

  navigate(`/roadmap/${normalizedCourse}`);
};

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading assessment...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter'] flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-md border border-gray-200 px-10 py-12">
        <div className="mb-8">
          <h2 className="text-sm uppercase tracking-wide text-blue-600 font-semibold mb-2">
            {course} Assessment
          </h2>
          <h1 className="text-2xl font-semibold text-gray-900">
            Question {current + 1} of {questions.length}
          </h1>
        </div>

        <p className="text-lg text-gray-800 mb-6 leading-relaxed">
          {questions[current].question}
        </p>

        <div className="space-y-4 mb-10">
          {questions[current].options.map((option, index) => (
            <button
              key={index}
              onClick={() => setSelected(index)}
              className={`w-full text-left px-5 py-3 rounded-lg border transition
                ${
                  selected === index
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-blue-400"
                }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Progress is saved automatically
          </p>

          <button
            onClick={handleNext}
            disabled={selected === null}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium
                       hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {current === questions.length - 1
              ? "Submit Assessment"
              : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}