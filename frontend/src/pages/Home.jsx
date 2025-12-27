import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Navbar from '../components/Common/Navbar'
import Footer from '../components/Common/Footer'

export default function Home() {
  const { isAuthenticated } = useAuthStore()

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Hero Section */}
        <section className="pt-20 pb-32 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center">
              <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Interviews</span> with AI
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
                Practice with AI-generated questions, get instant feedback, and track your improvement
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-10 rounded-lg transition transform hover:scale-105">
                    🎯 Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/register" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-10 rounded-lg transition transform hover:scale-105">
                      ✨ Get Started Free
                    </Link>
                    <Link to="/login" className="inline-block bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-4 px-10 rounded-lg transition">
                      🔓 Login
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
              <StatCard number="5000+" label="Questions" />
              <StatCard number="AI Powered" label="Instant Feedback" />
              <StatCard number="99%" label="Accuracy" />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard icon="🤖" title="AI Questions" desc="Get endless AI-generated questions tailored to your level" />
              <FeatureCard icon="⚡" title="Real-time Feedback" desc="Get instant analysis and suggestions on your answers" />
              <FeatureCard icon="📊" title="Analytics" desc="Track progress with detailed performance metrics" />
              <FeatureCard icon="📄" title="Resume Analysis" desc="Identify skill gaps for your target role" />
              <FeatureCard icon="🎯" title="Role-Based" desc="Practice for specific job roles" />
              <FeatureCard icon="📈" title="Progress Tracking" desc="See your improvement over time" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Ace Your Interviews?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of candidates preparing for their dream job</p>
            {!isAuthenticated && (
              <Link to="/register" className="inline-block bg-white text-blue-600 font-bold py-4 px-10 rounded-lg hover:bg-blue-50 transition transform hover:scale-105">
                Start Free Trial
              </Link>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}

function StatCard({ number, label }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl text-center">
      <p className="text-4xl font-bold text-blue-600 mb-2">{number}</p>
      <p className="text-gray-600 font-semibold">{label}</p>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition border-t-4 border-blue-600">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  )
}

