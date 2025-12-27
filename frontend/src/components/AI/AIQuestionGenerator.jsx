import { useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import aiService from '../../services/aiservice'
import { toast } from 'react-toastify'

export default function AIQuestionGenerator() {
  const { token } = useAuthStore()

  const [formData, setFormData] = useState({
    category: 'react',
    difficulty: 'medium',
    count: 5,
    topicFocus: ''
  })

  const [generatedQuestions, setGeneratedQuestions] = useState([])
  const [loading, setLoading] = useState(false)

  const handleGenerateQuestions = async (e) => {
    e.preventDefault()

    if (!token) {
      toast.error('Please login to generate questions')
      return
    }

    setLoading(true)
    setGeneratedQuestions([])

    try {
      const response = await aiService.generateQuestions(token, formData)

      const questions =
        response.questions ||
        response.data?.questions ||
        []

      setGeneratedQuestions(questions)
      toast.success(`Generated ${questions.length} questions 🎉`)
    } catch {
      toast.error('Failed to generate questions')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          🤖 AI Question Generator
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Generator Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Configure Generation
              </h2>

              <form onSubmit={handleGenerateQuestions} className="space-y-6">
                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                  >
                    <option value="react">⚛️ React</option>
                    <option value="node">🟢 Node.js</option>
                    <option value="mern">🚀 MERN</option>
                    <option value="dsa">📊 DSA</option>
                  </select>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Difficulty
                  </label>
                  <div className="flex gap-2">
                    {['easy', 'medium', 'hard'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, difficulty: level })
                        }
                        className={`flex-1 py-2 rounded-lg font-semibold transition ${
                          formData.difficulty === level
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Count */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Count: {formData.count}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={formData.count}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        count: Number(e.target.value)
                      })
                    }
                    className="w-full"
                  />
                </div>

                {/* Topic */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Topic Focus (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.topicFocus}
                    onChange={(e) =>
                      setFormData({ ...formData, topicFocus: e.target.value })
                    }
                    placeholder="e.g. Hooks, Lifecycle"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg disabled:opacity-50"
                >
                  {loading ? 'Generating...' : '✨ Generate Questions'}
                </button>
              </form>
            </div>
          </div>

          {/* Generated Questions */}
          <div className="lg:col-span-2">
            {generatedQuestions.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-4">🎯</div>
                <p className="text-xl text-gray-600">
                  Configure and generate questions to see them here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {generatedQuestions.map((q, i) => (
                  <div
                    key={q.id || i}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
                  >
                    <h3 className="text-lg font-bold text-gray-800 mb-3">
                      {q.title || `Question ${i + 1}`}
                    </h3>

                    {q.explanation && (
                      <p className="text-gray-700 mb-4">{q.explanation}</p>
                    )}

                    {Array.isArray(q.hints) && q.hints.length > 0 && (
                      <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800">
                        <strong>Hints:</strong> {q.hints.join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
