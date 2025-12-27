export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">About</h3>
            <p className="text-gray-400">AI-powered interview preparation platform</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Features</h3>
            <ul className="text-gray-400 space-y-2">
              <li>Mock Interviews</li>
              <li>AI Feedback</li>
              <li>Resume Analysis</li>
              <li>Analytics</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Follow</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#">Twitter</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">GitHub</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Interview Prep Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
