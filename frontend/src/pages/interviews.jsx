// frontend/src/pages/Interviews.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import interviewService from "../services/interviewservice";

export default function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all"); // all | in-progress | completed
  const navigate = useNavigate();

  // --- API: Get My Interviews ---
  const loadInterviews = async () => {
    try {
      setLoading(true);
      const data = await interviewService.getMyInterviews();
      setInterviews(data.interviews || []);
    } catch (err) {
      console.error("Get my interviews error:", err);
      alert("Interviews load nahi ho rahe.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInterviews();
  }, []);

  // --- API: Create Interview ---
  const handleCreate = async () => {
    try {
      const payload = {
        title: "New Mock Interview",
        role: "Frontend Developer",
        experience: "1-2 years",
      };
      const res = await interviewService.createInterview(payload);
      setInterviews((prev) => [...prev, res.interview]);
    } catch (err) {
      console.error("Create interview error:", err);
      alert("Interview create nahi ho paaya.");
    }
  };

  // --- Filtering logic ---
  const filtered = interviews.filter((iv) => {
    if (activeTab === "completed") return iv.status === "completed";
    if (activeTab === "in-progress") return iv.status !== "completed";
    return true; // all
  });

  return (
    <main className="min-h-[70vh] bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">My Interviews</h1>
            <p className="text-sm text-slate-300 mt-1">
              Create, continue and review your AI‑powered mock interviews.
            </p>
          </div>
          <button
            onClick={handleCreate}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold"
          >
            + Start New Interview
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-3 mb-5 text-sm">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3 py-1.5 rounded-full ${
              activeTab === "all"
                ? "bg-slate-800 text-white"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setActiveTab("in-progress")}
            className={`px-3 py-1.5 rounded-full ${
              activeTab === "in-progress"
                ? "bg-slate-800 text-white"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            In progress
          </button>

          <button
            onClick={() => setActiveTab("completed")}
            className={`px-3 py-1.5 rounded-full ${
              activeTab === "completed"
                ? "bg-slate-800 text-white"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            Completed
          </button>
        </div>

        {/* List */}
        {loading ? (
          <div className="border border-slate-800 rounded-2xl p-6 text-center text-slate-300">
            Loading interviews...
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-dashed border-slate-700 rounded-2xl p-8 text-center text-slate-300">
            <p className="font-medium mb-2">No interviews yet</p>
            <p className="text-sm">
              Click “Start New Interview” to create your first mock interview.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((iv) => (
              <article
                key={iv._id}
                className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl px-4 py-4"
              >
                <div>
                  <h2 className="font-semibold">{iv.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Role: {iv.role} • Experience: {iv.experience}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-slate-800 text-slate-200 capitalize">
                      {iv.status}
                    </span>
                    {iv.overallScore != null && (
                      <p className="text-xs text-emerald-400 mt-1">
                        Score: {iv.overallScore}%
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => navigate(`/interview/${iv._id}`)}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs"
                    >
                      {iv.status === "completed" ? "Review" : "Continue"}
                    </button>
                    <button
                      onClick={() => navigate(`/interview/${iv._id}#feedback`)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs"
                    >
                      View Feedback
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
