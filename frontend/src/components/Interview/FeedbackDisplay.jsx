export default function FeedbackDisplay({ feedback }) {
  if (!feedback) return null

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-8 mb-6 border-l-4 border-green-500">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-4xl">🤖</span>
        <div>
          <h3 className="text-2xl font-bold text-green-900">AI Feedback</h3>
          <p className="text-sm text-green-700">Your answer has been analyzed</p>
        </div>
      </div>

      {/* Score */}
      <div className="mb-6 p-4 bg-white rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-800">Score</span>

          <div className="flex items-center gap-2">
            <div className="w-32 h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-3 transition-all duration-500 ${
                  feedback.score >= 80
                    ? 'bg-green-500'
                    : feedback.score >= 60
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${Math.min(feedback.score, 100)}%` }}
              />
            </div>
            <span className="text-2xl font-bold text-gray-800">
              {feedback.score}%
            </span>
          </div>
        </div>
      </div>

      {/* Correctness */}
      <div className="mb-6 flex items-center gap-2">
        <span className="text-2xl">
          {feedback.isCorrect ? '✅' : '❌'}
        </span>
        <h4 className="font-bold text-gray-800">
          {feedback.isCorrect ? 'Correct Answer!' : 'Needs Improvement'}
        </h4>
      </div>

      {/* Strengths */}
      {feedback.strengths?.length > 0 && (
        <div className="mb-6">
          <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
            💪 Your Strengths
          </h4>
          <ul className="space-y-2">
            {feedback.strengths.map((strength, i) => (
              <li key={i} className="text-green-800 flex items-start gap-3">
                <span className="text-xl">✨</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Improvements */}
      {feedback.improvements?.length > 0 && (
        <div className="mb-6">
          <h4 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
            📈 Areas to Improve
          </h4>
          <ul className="space-y-2">
            {feedback.improvements.map((item, i) => (
              <li key={i} className="text-yellow-800 flex items-start gap-3">
                <span className="text-xl">🎯</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Overall Feedback */}
      <div className="p-4 bg-white rounded-lg border-l-4 border-blue-500">
        <p className="text-gray-800 leading-relaxed">
          <span className="font-bold">Feedback: </span>
          {feedback.feedback}
        </p>
      </div>

      {/* Auto next note */}
      <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-blue-700">
        Moving to next question in 3 seconds...
      </div>
    </div>
  )
}

