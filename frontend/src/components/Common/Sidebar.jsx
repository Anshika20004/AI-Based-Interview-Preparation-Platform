import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function Sidebar({ isOpen }) {
  const { user } = useAuthStore()

  return (
    <div className={`fixed left-0 top-0 h-full w-64 bg-gray-900 text-white p-6 transform transition-transform ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    } md:translate-x-0 md:relative md:w-auto`}>
      <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
        <span>📚</span> Interview Prep
      </h2>

      <div className="mb-8 p-4 bg-blue-600 rounded-lg">
        <p className="text-sm opacity-80 mb-1">Current User</p>
        <p className="font-bold">{user?.name}</p>
        <p className="text-xs opacity-70 mt-1">{user?.email}</p>
      </div>

      <nav className="space-y-2">
        <SidebarLink icon="📊" label="Dashboard" href="/dashboard" />
        <SidebarLink icon="🎬" label="Start Interview" href="/interview" />
        <SidebarLink icon="📈" label="Analytics" href="/analytics" />
        <SidebarLink icon="🤖" label="Question Generator" href="/ai-questions" />
        <SidebarLink icon="📄" label="Resume Analyzer" href="/resume-analyzer" />
        <SidebarLink icon="🛠️" label="Skill Analysis" href="/skill-analysis" />
      </nav>
    </div>
  )
}

function SidebarLink({ icon, label, href }) {
  return (
    <Link
      to={href}
      className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition font-medium"
    >
      <span className="text-xl">{icon}</span>
      {label}
    </Link>
  )
}
