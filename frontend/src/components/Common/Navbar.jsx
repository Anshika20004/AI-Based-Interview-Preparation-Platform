import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          📚 Interview Prep
        </Link>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              {/* Profile link with name */}
              <Link
                to="/profile"
                className="text-gray-700 font-medium hover:underline"
              >
                {user.name}
              </Link>

              <Link
                to="/dashboard"
                className="text-blue-600 hover:underline"
              >
                Dashboard
              </Link>
              <Link
                to="/interview"
                className="text-blue-600 hover:underline"
              >
                Interview
              </Link>
              <Link
                to="/analytics"
                className="text-blue-600 hover:underline"
              >
                Analytics
              </Link>

              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
