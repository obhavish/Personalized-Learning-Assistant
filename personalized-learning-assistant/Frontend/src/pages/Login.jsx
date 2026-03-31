import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Login failed");
      return;
    }

    // ✅ Save auth
    login(data.user);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    const pendingResult = JSON.parse(localStorage.getItem("pendingResult"));

    // 🔥 IMPORTANT FIX
    if (pendingResult) {
      // send result to backend so it gets saved in DB
      await fetch("/api/score", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify({
          course: pendingResult.course,
          score: pendingResult.score,
          total: pendingResult.total,
        }),
      });

      localStorage.removeItem("pendingResult");

      navigate(`/roadmap/${pendingResult.course}`);
      return;
    }

    navigate("/home");

  } catch (err) {
    setError("Something went wrong. Please try again.");
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 font-['Inter'] flex items-center justify-center px-6">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-lg border border-gray-200 grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* Left – Info Section */}
        <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 p-10">
          <div className="text-white max-w-sm">
            <h2 className="text-3xl font-semibold mb-4">
              Welcome Back
            </h2>
            <p className="text-blue-100 leading-relaxed">
              Login to access your personalized assessments, learning roadmaps,
              and progress insights.
            </p>
          </div>
        </div>

        {/* Right – Login Form */}
        <div className="p-10 md:p-12">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Login
          </h1>
          <p className="text-gray-600 mb-8">
            Enter your credentials to continue.
          </p>

          {error && (
            <p className="text-red-600 text-sm mb-4 text-center">
              {error}
            </p>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300
                           focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300
                           focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg
                         font-medium hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-6 text-center">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
