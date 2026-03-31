// frontend/src/services/api.js

export async function getAssessment(course) {
  const res = await fetch(`/api/assessment/${course}`);
  if (!res.ok) throw new Error("Failed to fetch assessment");
  return res.json();
}

export async function submitScore(data) {
  const res = await fetch(`/api/score`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to submit score");
  return res.json();
}

export async function getRoadmap(course, level) {
  const res = await fetch(`/api/roadmap/${course}?level=${level}`);
  if (!res.ok) throw new Error("Failed to fetch roadmap");
  return res.json();
}
