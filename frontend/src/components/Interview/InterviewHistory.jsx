import { useEffect, useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import interviewService from '../../services/interviewservice'
import { toast } from 'react-toastify'

export default function InterviewHistory() {
  const { token } = useAuthStore()
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }

    const fetchInterviews = async () => {
      try {
        const response = await interviewService.getInterviewHistory(token)
        const data =
          response.interviews ||
          response.data?.interviews ||
          []

        setInterviews(data)
      } catch {
        toast.error('Failed to load interview history')
      } finally {
        setLoading(false)
      }
    }

    fetchInterviews()
  }, [token])

  const filteredInterviews = interviews.filter((i) => {
    if (filter === 'all') return true
    return i?.difficulty === filter
  })

  if (loading) {
    return <div className="text-center py-10">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          📋 Interview History
        </h1>

        {/* Filters */}
        <div className="flex gap-4 mb-8">
          {['all', 'easy', 'medium', 'hard'].map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                filter === level
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {level === 'all'
                ? '📊 All'
                : level === 'easy'
                ? '🟢 Easy'
                : level === 'medium'
                ? '🟡 Medium'
                : '🔴 Hard'}
            </button>
          ))}
        </div>

        {/* Interview List */}
        {filteredInterviews.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <p className="text-2xl text-gray-600 mb-4">📭 No interviews yet</p>
            <p className="text-gray-500">
              Start your first interview to build your history
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredInterviews.map((interview) => (
              <div
                key={interview._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-l-4 border-blue-500"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 capitalize">
                      {interview.jobRole}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {new Date(interview.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-4xl font-bold text-blue-600">
                      {Math.round(interview.totalScore || 0)}
                    </p>
                    <p className="text-sm text-gray-600">/100</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full font-semibold ${
                      interview.difficulty === 'easy'
                        ? 'bg-green-100 text-green-800'
                        : interview.difficulty === 'medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {interview.difficulty}
                  </span>

                  <span className="text-gray-600">
                    ⏱️ {Math.round((interview.duration || 0) / 60)}m
                  </span>

                  <span className="text-gray-600">
                    📝 {interview.questions?.length || 0} questions
                  </span>

                  <span className="text-gray-600">
                    🎯 {Math.round(interview.accuracy || 0)}% accurate
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
