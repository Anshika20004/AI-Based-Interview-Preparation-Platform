import { useEffect, useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import analyticsService from '../../services/analyticsService'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

export default function SkillGapAnalysis() {
  const { token } = useAuthStore()
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }

    const fetchAnalytics = async () => {
      try {
        const response = await analyticsService.getUserAnalytics(token)
        const data =
          response.analytics ||
          response.data?.analytics ||
          null

        setAnalytics(data)
      } catch {
        console.error('Failed to load analytics')
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [token])

  if (loading) {
    return <div className="text-center py-10">Loading...</div>
  }

  const categories = analytics?.categoryWisePerformance || []

  const weakAreas = [...categories]
    .sort((a, b) => (a.accuracy || 0) - (b.accuracy || 0))
    .slice(0, 5)

  const strongAreas = [...categories]
    .sort((a, b) => (b.accuracy || 0) - (a.accuracy || 0))
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          📊 Skill Gap Analysis
        </h1>

        {/* Weak + Strong */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weak Areas */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              ⚠️ Areas Needing Improvement
            </h2>

            {weakAreas.length === 0 && (
              <p className="text-gray-500">No data available</p>
            )}

            {weakAreas.map((cat, i) => (
              <ProgressItem
                key={i}
                label={cat.category}
                accuracy={cat.accuracy}
                attempts={cat.attempts}
                color="red"
              />
            ))}
          </div>

          {/* Strong Areas */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              💪 Your Strengths
            </h2>

            {strongAreas.length === 0 && (
              <p className="text-gray-500">No data available</p>
            )}

            {strongAreas.map((cat, i) => (
              <ProgressItem
                key={i}
                label={cat.category}
                accuracy={cat.accuracy}
                attempts={cat.attempts}
                color="green"
              />
            ))}
          </div>
        </div>

        {/* Chart */}
        {categories.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">
              📈 Category Comparison
            </h2>

            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={categories}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="accuracy"
                  fill="#8b5cf6"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Recommendations */}
        <div className="mt-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            💡 Recommended Learning Path
          </h2>

          <div className="space-y-4">
            <RecommendationCard
              category="React Hooks"
              difficulty="🟡 Medium"
              reason="Focus on useEffect, useMemo, custom hooks"
            />
            <RecommendationCard
              category="System Design"
              difficulty="🔴 Hard"
              reason="Start with basic scalability and load balancing"
            />
            <RecommendationCard
              category="DSA - Graphs"
              difficulty="🔴 Hard"
              reason="Practice BFS, DFS, shortest path problems"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Reusable Components ---------- */

function ProgressItem({ label, accuracy = 0, attempts = 0, color }) {
  const barColor = color === 'red' ? 'bg-red-500' : 'bg-green-500'
  const textColor = color === 'red' ? 'text-red-600' : 'text-green-600'

  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-bold capitalize">{label}</span>
        <span className={`font-bold ${textColor}`}>
          {Math.round(accuracy)}%
        </span>
      </div>
      <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
        <div
          className={`${barColor} h-3`}
          style={{ width: `${accuracy}%` }}
        />
      </div>
      <p className="text-xs text-gray-600 mt-1">
        {attempts} attempts
      </p>
    </div>
  )
}

function RecommendationCard({ category, difficulty, reason }) {
  return (
    <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
      <div className="flex justify-between mb-2">
        <h3 className="font-bold">{category}</h3>
        <span className="text-sm">{difficulty}</span>
      </div>
      <p className="text-sm text-gray-600">{reason}</p>
    </div>
  )
}
