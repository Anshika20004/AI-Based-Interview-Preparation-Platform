import { useState } from 'react'

export default function AnswerInput({ value, onChange, onSubmit, loading }) {
  const [charCount, setCharCount] = useState(value.length)

  const handleChange = (e) => {
    const text = e.target.value
    onChange(text)
    setCharCount(text.length)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
      <div className="mb-4">
        <label className="block text-lg font-bold text-gray-800 mb-3">
          ✍️ Your Answer
        </label>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Share your thoughts</span>
          <span className={`text-sm font-semibold ${charCount > 1000 ? 'text-red-600' : 'text-gray-600'}`}>
            {charCount} / 2000
          </span>
        </div>
      </div>

      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Explain your answer in detail. Be clear and concise..."
        rows="8"
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none font-mono text-sm"
      />

      <div className="mt-4 flex gap-3">
        <button
          onClick={onSubmit}
          disabled={!value.trim() || loading}
          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin">⚙️</span>
              Analyzing...
            </>
          ) : (
            <>
              ✅ Submit Answer
            </>
          )}
        </button>
        <button
          type="button"
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition"
        >
          💾 Save Draft
        </button>
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-700">
        <p className="font-semibold mb-2">📝 Pro Tips:</p>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li>Write complete sentences and explain your reasoning</li>
          <li>Provide examples where applicable</li>
          <li>Mention time complexity for algorithms</li>
          <li>Discuss trade-offs and alternatives</li>
        </ul>
      </div>
    </div>
  )
}
