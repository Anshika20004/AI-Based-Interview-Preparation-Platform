export default function QuestionCard({ question, index, total }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Question {index + 1} of {total}</h2>
        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
          {question.difficulty || 'Medium'}
        </div>
      </div>

      <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <p className="text-lg text-gray-700 mb-6">{question.text}</p>

      {question.hints && question.hints.length > 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Hints:</h3>
          <ul className="space-y-1">
            {question.hints.map((hint, i) => (
              <li key={i} className="text-blue-800">• {hint}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="text-sm text-gray-500">
        Time Limit: <span className="font-semibold">{question.timeLimit || 300}s</span>
      </div>
    </div>
  )
}
