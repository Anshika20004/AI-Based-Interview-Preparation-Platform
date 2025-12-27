import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function ScoreHistory({ interviews = [] }) {
  const defaultData = [
    { role: 'React', score: 78, attempts: 3 },
    { role: 'Node', score: 82, attempts: 2 },
    { role: 'MERN', score: 75, attempts: 2 },
    { role: 'DSA', score: 68, attempts: 4 }
  ]

  const chartData = interviews && interviews.length > 0 
    ? interviews.map(i => ({ role: i.role, score: i.score }))
    : defaultData

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>📊</span> Score History by Role
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="role" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
