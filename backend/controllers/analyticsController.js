// src/pages/Analytics.jsx - ✅ FULLY BACKEND CONNECTED
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";
import analyticsService from "../services/analyticsService";
import interviewService from "../services/interviewservice";

export default function Analytics() {
  const [userAnalytics, setUserAnalytics] = useState({});
  const [performanceTrend, setPerformanceTrend] = useState([]);
  const [readinessScore, setReadinessScore] = useState(0);
  const [categoryAnalysis, setCategoryAnalysis] = useState([]);
  const [interviewsData, setInterviewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllAnalyticsData();
  }, []);

  const fetchAllAnalyticsData = async () => {
    try {
      setLoading(true);
      
      // ✅ ALL YOUR BACKEND ENDPOINTS
      const [
        analyticsRes,
        trendRes,
        readinessRes,
        categoryRes,
        interviewsRes
      ] = await Promise.all([
        analyticsService.getUserAnalytics(),
        analyticsService.getPerformanceTrend(),
        analyticsService.getReadinessScore(),
        analyticsService.getCategoryAnalysis(),
        interviewService.getMyInterviews()
      ]);

      setUserAnalytics(analyticsRes || {});
      setPerformanceTrend(trendRes || []);
      setReadinessScore(readinessRes || 0);
      setCategoryAnalysis(categoryRes || []);
      setInterviewsData(interviewsRes.interviews || []);

    } catch (error) {
      console.error("Analytics fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-400 mx-auto mb-4"></div>
            <p className="text-white text-lg">Loading your analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900">
      <Navbar />
      
      {/* Hero Header */}
      <div className="relative pt-24 pb-12 px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-indigo-500/5 to-pink-500/10 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent mb-4">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Your complete interview performance insights
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 pb-24 space-y-12">
        {/* ✅ REAL BACKEND DATA - KPI Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard 
            value={interviewsData.length}
            subtitle="Total Interviews"
            color="from-emerald-500 to-green-500"
            icon="📊"
          />
          <StatCard 
            value={readinessScore}
            subtitle="Readiness Score"
            color="from-purple-500 to-indigo-500"
            icon="⭐"
            suffix="%"
          />
          <StatCard 
            value={interviewsData.filter(iv => iv.status === 'completed').length}
            subtitle="Completed"
            color="from-blue-500 to-cyan-500"
            icon="✅"
          />
          <StatCard 
            value={performanceTrend.length}
            subtitle="Trends Analyzed"
            color="from-orange-500 to-red-500"
            icon="📈"
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ✅ Performance Trend - YOUR BACKEND DATA */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              Performance Trend <span className="text-sm text-slate-400">(Last {performanceTrend.length} interviews)</span>
            </h3>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {performanceTrend.slice(0, 8).map((trend, i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-xl">
                  <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{trend.category || `Interview ${i+1}`}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(trend.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="w-24 bg-slate-800 rounded-full h-3 relative overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-700"
                      style={{ width: `${trend.score || 0}%` }}
                    />
                  </div>
                  <span className="font-bold text-white min-w-[50px] text-right">
                    {trend.score || 0}%
                  </span>
                </div>
              ))}
              {performanceTrend.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  No trend data yet
                </div>
              )}
            </div>
          </div>

          {/* ✅ Category Analysis - YOUR BACKEND DATA */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Category Breakdown</h3>
              <div className="space-y-3">
                {categoryAnalysis.slice(0, 4).map((category, i) => (
                  <CategoryChip key={i} data={category} />
                ))}
              </div>
            </div>

            {/* Recent Interviews */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Recent Interviews</h3>
                <button 
                  onClick={() => navigate('/interview')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-sm font-medium transition-all"
                >
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {interviewsData.slice(0, 3).map((interview) => (
                  <InterviewCard 
                    key={interview._id} 
                    data={interview}
                    onClick={() => navigate(`/interview/${interview._id}`)}
                  />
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

// ✅ Reusable Components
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

const CategoryChip = ({ data }) => (
  <div className="group flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 hover:scale-[1.02] transition-all duration-200">
    <div>
      <span className="text-white font-semibold text-sm">{data.category}</span>
      <p className="text-xs text-slate-400">{data.attempted} attempts</p>
    </div>
    <span className="text-lg font-bold bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
      {Math.round(data.averageScore)}%
    </span>
  </div>
);

const InterviewCard = ({ data, onClick }) => (
  <div 
    className="flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800/70 rounded-2xl border border-slate-700/50 transition-all cursor-pointer group hover:shadow-lg"
    onClick={onClick}
  >
    <div className="flex items-center gap-4 flex-1">
      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
        <span className="text-xl">🎤</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white text-sm truncate">{data.title || 'Mock Interview'}</p>
        <p className="text-xs text-slate-400 capitalize">{data.status || 'pending'}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-bold text-lg text-emerald-400">
        {data.overallScore || data.score || 'N/A'}%
      </p>
    </div>
  </div>
);
