import { useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import aiService from '../../services/aiservice'
import { toast } from 'react-toastify'

export default function ResumeAnalyzer() {
  const { token } = useAuthStore()

  const [resumeText, setResumeText] = useState('')
  const [jobRole, setJobRole] = useState('react')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyzeResume = async (e) => {
    e.preventDefault()

    if (!token) {
      toast.error('Please login to analyze your resume')
      return
    }

    if (!resumeText.trim()) {
      toast.error('Please paste your resume text')
      return
    }

    if (resumeText.length < 100) {
      toast.warning('Resume text is too short for analysis')
      return
    }

    setLoading(true)
    setAnalysis(null)

    try {
      const response = await aiService.analyzeResume(token, {
        resumeText,
        jobRole
      })

      const result =
        response.analysis ||
        response.data?.analysis ||
        null

      setAnalysis(result)
      toast.success('Resume analyzed successfully 📊')
    } catch {
      toast.error('Failed to analyze resume')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          📄 Resume Analyzer
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <form onSubmit={handleAnalyzeResume} className="space-y-6">
                {/* Role */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Target Job Role
                  </label>
                  <select
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none"
                  >
                    <option value="react">⚛️ React Developer</option>
                    <option value="node">🟢 Node.js Developer</option>
                    <option value="mern">🚀 MERN Developer</option>
                    <option value="dsa">📊 DSA Engineer</option>
                  </select>
                </div>

                {/* Resume */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Paste Your Resume
                  </label>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume text here..."
                    rows="12"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-3 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin">⚙️</span>
                      Analyzing...
                    </>
                  ) : (
                    <>🔍 Analyze Resume</>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-1">
            {analysis ? (
              <div className="space-y-4 sticky top-4">
                {/* ATS */}
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
                  <p className="text-sm opacity-90 mb-2">ATS Score</p>
                  <p className="text-4xl font-bold">
                    {analysis.atsScore ?? 0}%
                  </p>
                </div>

                {/* Skills */}
                {Array.isArray(analysis.extractedSkills) &&
                  analysis.extractedSkills.length > 0 && (
                    <div className="bg-white rounded-xl shadow-md p-6">
                      <h3 className="font-bold mb-3">✨ Skills Found</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.extractedSkills.slice(0, 5).map((s, i) => (
                          <span
                            key={i}
                            className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Gaps */}
                {Array.isArray(analysis.skillGaps) &&
                  analysis.skillGaps.length > 0 && (
                    <div className="bg-white rounded-xl shadow-md p-6">
                      <h3 className="font-bold mb-3">📈 Skill Gaps</h3>
                      <ul className="space-y-2">
                        {analysis.skillGaps.slice(0, 3).map((g, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-700 flex gap-2"
                          >
                            <span className="text-orange-500">⚠️</span>
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="text-5xl mb-4">📊</div>
                <p className="text-gray-600">
                  Analysis results will appear here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

