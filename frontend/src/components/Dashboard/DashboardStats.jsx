export default function DashboardStats({ stats = {} }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatBox 
        icon="📝" 
        label="Interviews" 
        value={stats.interviews || 0}
        trend="+12%"
      />
      <StatBox 
        icon="⭐" 
        label="Avg Score" 
        value={`${Math.round(stats.avgScore || 0)}`}
        trend="+5%"
        suffix="/100"
      />
      <StatBox 
        icon="🎯" 
        label="Accuracy" 
        value={`${Math.round(stats.accuracy || 0)}`}
        trend="+8%"
        suffix="%"
      />
      <StatBox 
        icon="📚" 
        label="Categories" 
        value={stats.categories || 0}
        trend="New"
      />
    </div>
  )
}

function StatBox({ icon, label, value, trend, suffix = '' }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div className="text-3xl">{icon}</div>
        <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">{trend}</span>
      </div>
      <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-gray-800">{value}{suffix}</p>
    </div>
  )
}
