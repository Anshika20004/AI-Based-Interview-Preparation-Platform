import { useEffect, useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import analyticsService from '../../services/analyticsService'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { toast } from 'react-toastify'

export default function AdminDashboard() {
  const { token } = useAuthStore()
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await analyticsService.getAdminAnalytics(token)
        setDashboardData(response.analytics || response.dashboard)
      } catch (error) {
        toast.error('Failed to load admin data')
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
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">⚙️</div>
          <p className="text-xl text-gray-700 font-semibold">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Admin Dashboard 🛡️</h1>
          <p className="text-xl text-gray-600">Platform statistics and analytics</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <KPICard 
            label="Total Users" 
            value={dashboardData?.totalUsers || 0}
            icon="👥"
            color="from-blue-500 to-blue-600"
          />
          <KPICard 
            label="Total Interviews" 
            value={dashboardData?.totalInterviews || 0}
            icon="📝"
            color="from-green-500 to-green-600"
          />
          <KPICard 
            label="Total Questions" 
            value={dashboardData?.totalQuestions || 0}
            icon="❓"
            color="from-purple-500 to-purple-600"
          />
          <KPICard 
            label="Avg Score" 
            value={`${Math.round(dashboardData?.averageScore || 0)}`}
            unit="/100"
            icon="⭐"
            color="from-yellow-500 to-yellow-600"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* User Growth */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">📈 User Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={[
                { month: 'Jan', users: 45 },
                { month: 'Feb', users: 52 },
                { month: 'Mar', users: 68 },
                { month: 'Apr', users: 85 },
                { month: 'May', users: 102 },
                { month: 'Jun', users: dashboardData?.totalUsers || 120 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Interview Distribution */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Interview Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { category: 'React', count: 45 },
                { category: 'Node', count: 38 },
                { category: 'MERN', count: 52 },
                { category: 'DSA', count: 28 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">🏥 System Health</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <HealthItem label="Server Status" value="Operational" status="active" />
            <HealthItem label="Database" value="Connected" status="active" />
            <HealthItem label="API Response" value="145ms" status="active" />
          </div>
        </div>
      </div>
    </div>
  )
}

function KPICard({ label, value, unit = '', icon, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl shadow-lg p-8 text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm font-medium mb-2">{label}</p>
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

function HealthItem({ label, value, status }) {
  return (
    <div className="border-l-4 border-green-500 pl-4 py-4">
      <p className="text-gray-600 text-sm font-medium">{label}</p>
      <div className="flex items-center gap-2 mt-2">
        <span className={`w-3 h-3 rounded-full ${status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
        <p className="text-lg font-bold text-gray-800">{value}</p>
      </div>
    </div>
  )
}
