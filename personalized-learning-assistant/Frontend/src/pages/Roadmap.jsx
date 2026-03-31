import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { authFetch } from "../utils/authFetch";

export default function Roadmap() {
  const { course } = useParams();
  const navigate = useNavigate();

  // ✅ FIX-3: normalize once
  const normalizedCourse = course.toLowerCase();

  const isAuthenticated = !!localStorage.getItem("token");

  const [assessment, setAssessment] = useState(null);
  const [sections, setSections] = useState([]);
  const [loadingAssessment, setLoadingAssessment] = useState(true);
  const [loadingRoadmap, setLoadingRoadmap] = useState(true);

  // 🔹 STEP 1: Load assessment data
  useEffect(() => {
    async function loadAssessment() {
      try {
        setLoadingAssessment(true);

        // ✅ Logged-in → DB
        if (isAuthenticated) {
          const res = await authFetch(
            `/api/assessment/last/${normalizedCourse}`
          );
          if (!res.ok) throw new Error("No assessment");
          const data = await res.json();
          setAssessment(data);
        }
        // ✅ Guest → localStorage
        else {
          const stored = JSON.parse(localStorage.getItem("pendingResult"));
          if (!stored || stored.course !== normalizedCourse) {
            throw new Error("No assessment");
          }
          setAssessment(stored);
        }
      } catch {
        setAssessment(null);
      } finally {
        setLoadingAssessment(false);
      }
    }

    loadAssessment();
  }, [normalizedCourse, isAuthenticated]);

  // 🔹 STEP 2: Load roadmap once level is known
  useEffect(() => {
    async function loadRoadmap() {
      if (!assessment?.level) {
        setLoadingRoadmap(false);
        return;
      }

      try {
        setLoadingRoadmap(true);
        const res = await authFetch(
          `/api/roadmap/${normalizedCourse}?level=${assessment.level}`
        );
        if (!res.ok) throw new Error("Roadmap error");
        const data = await res.json();
        setSections(data.sections || []);
      } catch {
        setSections([]);
      } finally {
        setLoadingRoadmap(false);
      }
    }

    loadRoadmap();
  }, [assessment, normalizedCourse]);

  // ❌ Still loading assessment
  if (loadingAssessment) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading assessment...
      </div>
    );
  }

  // ❌ No assessment available
  if (!assessment) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No assessment data found. Please take the assessment.
      </div>
    );
  }

  const { score, total, level } = assessment;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter'] flex items-center justify-center">
      <div className="relative max-w-4xl w-full bg-white rounded-2xl border border-gray-200 shadow-md px-10 py-14">

        {/* Header */}
        <div className="mb-10 text-center">
          <h2 className="text-sm uppercase tracking-wide text-blue-600 font-semibold mb-2">
            Personalized Learning Roadmap
          </h2>
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">
            {course} Roadmap
          </h1>
          <p className="text-gray-600 text-lg">
            Based on your assessment score ({score}/{total}) and level{" "}
            <strong>{level}</strong>, we have generated a customized learning path.
          </p>
        </div>

        {/* Roadmap */}
        <div
          className={`relative transition ${
            !isAuthenticated ? "filter blur-sm select-none" : ""
          }`}
        >
          {loadingRoadmap ? (
            <p className="text-center text-gray-500">
              Generating roadmap...
            </p>
          ) : sections.length === 0 ? (
            <p className="text-center text-gray-500">
              No roadmap available for this level.
            </p>
          ) : (
            <div className="relative">
              <div className="absolute left-1/2 top-0 h-full w-1 bg-gray-300 transform -translate-x-1/2" />

              <div className="space-y-16">
                {sections.map((section, index) => {
                  const isLeft = index % 2 === 0;

                  return (
                    <div
                      key={index}
                      className={`relative flex ${
                        isLeft ? "justify-start pr-10" : "justify-end pl-10"
                      }`}
                    >
                      <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                        <div className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-lg shadow">
                          {index + 1}
                        </div>
                      </div>

                      <div className="w-[45%] bg-white border border-gray-200 rounded-xl shadow-md p-6">
                        <div className="mb-3 inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                          {section.title}
                        </div>

                        <ul className="mt-4 space-y-2 text-gray-700 list-disc list-inside">
                          {section.topics.map((topic, i) => (
                            <li key={i}>{topic}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-10 flex justify-center gap-4">
          <button
            onClick={() => navigate(`/quiz/${normalizedCourse}`)}
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
          >
            Retake Assessment
          </button>
        </div>

      </div>
    </div>
  );
}
