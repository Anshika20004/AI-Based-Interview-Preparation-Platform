export default function SkillAnalytics({ skills = [] }) {
  const defaultSkills = [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 90 },
    { name: 'Node.js', level: 78 },
    { name: 'DSA', level: 72 },
    { name: 'System Design', level: 65 }
  ]

  const skillData = skills && skills.length > 0 ? skills : defaultSkills

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
        <span>🛠️</span> Skill Proficiency
      </h2>
      <div className="space-y-6">
        {skillData.map((skill, i) => (
          <div key={i}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-gray-800">{skill.name || skill}</span>
              <span className="font-bold text-blue-600">{skill.level || 75}%</span>
            </div>
            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 transition-all"
                style={{ width: `${skill.level || 75}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
