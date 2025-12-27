import { useEffect, useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import analyticsService from '../../services/analyticsService'
import interviewService from '../../services/interviewservice'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { toast } from 'react-toastify'

export default function CandidateDashboard() {
  const { user, token } = useAuthStore()
  const [analytics, setAnalytics] = useState(null)
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsRes, interviewsRes] = await Promise.all([
          analyticsService.getUserAnalytics(token),
          interviewService.getInterviewHistory(token)
        ])
        
        setAnalytics(analyticsRes.analytics)
        setInterviews(interviewsRes.interviews || [])
      } catch (error) {
        toast.error('Failed to load dashboard data')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchData()
    }
  }, [token])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">📊</div>
          <p className="text-xl text-gray-700 font-semibold">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Welcome back, {user?.name}! 👋</h1>
          <p className="text-xl text-gray-600">Your journey to mastering interviews starts here</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard 
            title="Total Interviews" 
            value={analytics?.totalInterviews || 0}
            icon="📝"
            color="from-blue-500 to-blue-600"
          />
          <StatCard 
            title="Average Score" 
            value={`${Math.round(analytics?.averageScore || 0)}`}
            unit="/100"
            icon="⭐"
            color="from-yellow-500 to-yellow-600"
          />
          <StatCard 
            title="Accuracy Rate" 
            value={`${Math.round(analytics?.accuracyRate || 0)}`}
            unit="%"
            icon="🎯"
            color="from-green-500 to-green-600"
          />
          <StatCard 
            title="Categories Practiced" 
            value={analytics?.categoryWisePerformance?.length || 0}
            icon="📚"
            color="from-purple-500 to-purple-600"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'overview'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📊 Overview
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'history'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📋 Interview History
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'categories'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📈 Category Analysis
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Performance Trend */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">📈 Performance Trend</h2>
              {analytics?.recentInterviews && analytics.recentInterviews.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analytics.recentInterviews}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="role" />
                    <YAxis />
                    <Tooltip contentStyle={{ backgroundColor: '#f3f4f6', borderRadius: '8px' }} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-gray-500 text-center py-10">No interviews yet</p>
              )}
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">🎯 Quick Stats</h2>
              <div className="space-y-4">
                <StatItem label="Last Interview" value={interviews?.jobRole || 'N/A'} />
                <StatItem label="Best Score" value={`${Math.max(...(analytics?.recentInterviews?.map(i => i.score) || []))} / 100`} />
                <StatItem label="Total Time Spent" value={`${(interviews.reduce((acc, i) => acc + (i.duration || 0), 0) / 60).toFixed(1)}h`} />
                <StatItem label="Consistency" value={`${Math.round(analytics?.accuracyRate || 0)}% accuracy`} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">📋 Recent Interviews</h2>
            {interviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600 mb-4">No interviews yet</p>
                <p className="text-gray-500">Start your first interview to see history here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {interviews.slice(0, 10).map((interview, i) => (
                  <InterviewCard key={interview._id || i} interview={interview} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Category Performance</h2>
            {analytics?.categoryWisePerformance && analytics.categoryWisePerformance.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={analytics.categoryWisePerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip contentStyle={{ backgroundColor: '#f3f4f6', borderRadius: '8px' }} />
                  <Legend />
                  <Bar dataKey="accuracy" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="attempts" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-10">No category data yet</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ title, value, unit = '', icon, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl shadow-lg p-8 text-white transform hover:scale-105 transition`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm font-medium mb-2">{title}</p>
          <p className="text-4xl font-bold flex items-baseline gap-2">
            {value}
            {unit && <span className="text-2xl">{unit}</span>}
          </p>
        </div>
        <span className="text-5xl opacity-80">{icon}</span>
      </div>
    </div>
  )
}

function StatItem({ label, value }) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
      <span className="text-gray-600 font-medium">{label}</span>
      <span className="text-gray-800 font-bold text-lg">{value}</span>
    </div>
  )
}

function InterviewCard({ interview }) {
  return (
    <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800 capitalize">{interview.jobRole}</h3>
          <p className="text-sm text-gray-600">{new Date(interview.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-blue-600">{Math.round(interview.totalScore)}</p>
          <p className="text-sm text-gray-600">/100</p>
        </div>
      </div>
      <div className="flex gap-4 text-sm">
        <span className={`px-3 py-1 rounded-full font-semibold ${
          interview.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
          interview.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {interview.difficulty}
        </span>
        <span className="text-gray-600">{interview.questions?.length || 0} questions</span>
      </div>
    </div>
  )
}

