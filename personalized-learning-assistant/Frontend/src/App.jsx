import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import PreAssessment from "./pages/PreAssessment";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Quiz from "./pages/Quiz";
import Roadmap from "./pages/Roadmap";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Assessments from "./pages/Assessments";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pre-assessment/:course" element={<PreAssessment />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assessments" element={<Assessments />} />
        <Route path="/quiz/:course" element={<Quiz />} />
        <Route path="/roadmap/:course" element={<Roadmap />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
