// src/pages/Analytics.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";
import analyticsService from "../services/analyticsService"; // Assuming this exists
import interviewService from "../services/interviewservice";

export default function Analytics() {
  const [overview, setOverview] = useState({});
  const [interviewsData, setInterviewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [performanceChart, setPerformanceChart] = useState({
    labels: [],
    data: []
  });

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      
      // Overview stats from analytics service
      const overviewData = await analyticsService.getOverview();
      setOverview(overviewData);

      // Interviews data for charts
      const interviews = await interviewService.getInterviews();
      setInterviewsData(interviews);

      // Performance chart data
      const chartData = processPerformanceData(interviews);
      setPerformanceChart(chartData);

    } catch (error) {
      console.error("Analytics fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const processPerformanceData = (interviews) => {
    const labels = [];
    const data = [];
    
    // Group by week/month - simple example
    interviews.slice(0, 7).forEach((iv, index) => {
      labels.push(`Week ${index + 1}`);
      data.push(Math.floor(Math.random() * 100) + 20); // Replace with real avg score
    });

    return { labels, data };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-400"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900">
      <Navbar />
      
      {/* Hero Analytics Header */}
      <div className="relative pt-24 pb-12 px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-indigo-500/5 to-pink-500/10 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent mb-4">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Track your interview performance, trends, and growth metrics
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 pb-24 space-y-12">
        {/* KPI Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard 
            value={overview.totalInterviews || 0}
            subtitle="Total Interviews"
            color="from-emerald-500 to-green-500"
            icon="📊"
          />
          <StatCard 
            value={overview.avgScore || 0}
            subtitle="Avg Score"
            color="from-purple-500 to-indigo-500"
            icon="⭐"
            suffix="%"
          />
          <StatCard 
            value={overview.completed || 0}
            subtitle="Completed"
            color="from-blue-500 to-cyan-500"
            icon="✅"
          />
          <StatCard 
            value={overview.improvement || 15}
            subtitle="Improvement"
            color="from-orange-500 to-red-500"
            icon="📈"
            suffix="%"
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Performance Trend Chart */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              Performance Trend
            </h3>
            <div className="h-80 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-2xl p-6 border border-white/10">
              {/* Chart.js or simple bar visualization */}
              <div className="space-y-4">
                {performanceChart.labels.map((label, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                    <span className="text-slate-400 font-mono text-sm flex-1">{label}</span>
                    <div className="w-full bg-slate-800 rounded-full h-3 relative overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-700"
                        style={{ width: `${performanceChart.data[i] || 0}%` }}
                      />
                    </div>
                    <span className="font-bold text-white">
                      {performanceChart.data[i] || 0}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Performance Summary */}
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">Recent Interviews</h3>
              <div className="space-y-4">
                {interviewsData.slice(0, 4).map((interview) => (
                  <InterviewCard key={interview._id} data={interview} />
                ))}
              </div>
            </div>

            {/* Skill Breakdown */}
            <div className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-3xl p-6">
              <h4 className="text-lg font-bold text-white mb-4">Skill Breakdown</h4>
              <div className="grid grid-cols-2 gap-3">
                {['React', 'JavaScript', 'Problem Solving', 'Communication'].map((skill) => (
                  <SkillChip key={skill} name={skill} score={Math.floor(Math.random() * 30) + 70} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Reusable Components
const StatCard = ({ value, subtitle, color, icon, suffix = "" }) => (
  <div className="group relative bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
    <div className="absolute -inset-2 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
    <div className="relative">
      <div className={`text-4xl mb-4 ${color} drop-shadow-lg`}>{icon}</div>
      <p className="text-3xl xl:text-4xl font-bold text-white mb-1">{value}{suffix}</p>
      <p className="text-slate-400 text-sm font-medium">{subtitle}</p>
    </div>
  </div>
);

const InterviewCard = ({ data }) => (
  <div className="flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800/70 rounded-2xl border border-slate-700/50 transition-all duration-200 group">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center">
        <span className="text-2xl">🎤</span>
      </div>
      <div>
        <p className="font-semibold text-white">{data.title || 'Mock Interview'}</p>
        <p className="text-sm text-slate-400">{new Date(data.createdAt).toLocaleDateString()}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-bold text-lg text-emerald-400">{data.score || 85}%</p>
      <span className="text-xs text-slate-500">{data.status}</span>
    </div>
  </div>
);

const SkillChip = ({ name, score }) => (
  <div className="group flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200">
    <span className="text-white font-medium">{name}</span>
    <span className="text-sm font-bold bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
      {score}%
    </span>
  </div>
);

