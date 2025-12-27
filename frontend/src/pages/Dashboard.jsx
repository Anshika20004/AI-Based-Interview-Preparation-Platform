// frontend/src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";
import interviewService from "../services/interviewservice";
import analyticsService from "../services/analyticsService";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentInterviews, setRecentInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [analyticsRes, interviewsRes] = await Promise.all([
          analyticsService.getOverview(), // /api/analytics/overview
          interviewService.getMyInterviews(), // /api/interview/my
        ]);

        setStats(analyticsRes.data || analyticsRes);
        setRecentInterviews((interviewsRes.interviews || []).slice(0, 4));
      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-[80vh] bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
          {/* Hero strip */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600/80 via-purple-600/80 to-slate-900 border border-indigo-500/40 px-6 py-6 sm:px-8 sm:py-7">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-indigo-100/80">
                  Dashboard
                </p>
                <h1 className="mt-2 text-2xl sm:text-3xl font-semibold">
                  Practice smarter,{" "}
                  <span className="text-amber-300">interview stronger</span>
                </h1>
                <p className="mt-2 text-sm text-indigo-100/90 max-w-xl">
                  See how many mock interviews you have done, what your scores
                  look like and which skills are improving over time.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => (window.location.href = "/interview")}
                  className="px-5 py-2 rounded-xl bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100"
                >
                  + New mock interview
                </button>
                <button
                  onClick={() => (window.location.href = "/analytics")}
                  className="px-5 py-2 rounded-xl bg-slate-900/40 border border-indigo-200/60 text-sm hover:bg-slate-900/70"
                >
                  Open analytics
                </button>
              </div>
            </div>

            {/* decorative circles */}
            <div className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full border border-white/20 blur-[1px]" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-40 w-40 rounded-full bg-indigo-500/30 blur-3xl" />
          </section>

          {/* Stats row */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              title="Total interviews"
              value={stats?.totalInterviews ?? 0}
              subtitle="All practice sessions"
              accent="bg-blue-500"
            />
            <StatCard
              title="Average score"
              value={stats?.averageScore ? `${stats.averageScore}%` : "—"}
              subtitle="Last 10 sessions"
              accent="bg-violet-500"
            />
            <StatCard
              title="Completed"
              value={stats?.completedInterviews ?? 0}
              subtitle="Finished mock rounds"
              accent="bg-emerald-500"
            />
          </section>

          {/* Bottom grid: recent + insights */}
          <section className="grid grid-cols-1 lg:grid-cols-[2fr,1.2fr] gap-6">
            {/* Recent interviews timeline-style */}
            <div className="rounded-3xl bg-slate-900/80 border border-slate-800 px-5 py-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Recent interviews</h2>
                <button
                  onClick={() => (window.location.href = "/interview")}
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  View all
                </button>
              </div>

              {loading ? (
                <p className="text-sm text-slate-400">Loading interviews...</p>
              ) : recentInterviews.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No interviews yet. Start your first mock interview to see a
                  timeline here.
                </p>
              ) : (
                <ul className="space-y-3">
                  {recentInterviews.map((iv, idx) => (
                    <li key={iv._id} className="flex gap-3">
                      {/* timeline bar */}
                      <div className="flex flex-col items-center mt-1">
                        <span className="h-2 w-2 rounded-full bg-indigo-400" />
                        {idx !== recentInterviews.length - 1 && (
                          <span className="flex-1 w-px bg-slate-700 mt-1" />
                        )}
                      </div>

                      <div className="flex-1 flex items-center justify-between rounded-2xl bg-slate-950/70 border border-slate-800 px-4 py-3">
                        <div>
                          <p className="text-sm font-medium">{iv.title}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Role: {iv.role} • Experience: {iv.experience}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-[11px] bg-slate-800 text-slate-200 capitalize">
                            {iv.status}
                          </span>
                          {iv.overallScore != null && (
                            <p className="text-[11px] text-emerald-400 mt-1">
                              {iv.overallScore}% score
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Skill + tips panel */}
            <div className="rounded-3xl bg-slate-900/80 border border-slate-800 px-5 py-5 space-y-4">
              <h2 className="text-lg font-semibold">Skill snapshot</h2>

              {stats?.topSkills?.length ? (
                <>
                  <p className="text-sm text-slate-300">
                    Strong areas from your latest interviews:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {stats.topSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs border border-emerald-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-400">
                  Complete a few interviews to see which skills stand out as
                  your strengths.
                </p>
              )}

              <div className="pt-3 border-t border-slate-800">
                <p className="text-xs font-medium text-slate-300 mb-1">
                  Prep tip of the day
                </p>
                <p className="text-xs text-slate-400">
                  Before each mock, pick one focus area (for example: arrays or
                  React hooks) and ask AI to generate more questions in that
                  topic.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

function StatCard({ title, value, subtitle, accent }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-slate-800 px-4 py-4">
      <div className="relative z-10">
        <p className="text-[11px] uppercase tracking-wide text-slate-400">
          {title}
        </p>
        <p className="mt-2 text-2xl font-semibold">{value}</p>
        <p className="mt-1 text-[11px] text-slate-500">{subtitle}</p>
      </div>
      <div
        className={`absolute -right-6 -bottom-6 h-16 w-16 rounded-full ${accent} opacity-60 blur-xl`}
      />
    </div>
  );
}
