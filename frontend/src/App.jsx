import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import MockInterview from "./components/Interview/MockInterview";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";   // <-- NEW
import NotFound from "./pages/NotFound";

// Components
import AuthGuard from "./components/Auth/AuthGuard";

// Styles
import "./styles/globals.css";

export default function App() {
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  return (
    <>
      <Router>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />

          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />}
          />

          <Route
            path="/register"
            element={isLoggedIn ? <Navigate to="/dashboard" /> : <Register />}
          />

          {/* PROTECTED ROUTES */}
          <Route
            path="/dashboard"
            element={
              <AuthGuard>
                <Dashboard />
              </AuthGuard>
            }
          />

          {/* Interview list */}
          <Route
            path="/interview"
            element={
              <AuthGuard>
                <Interview />
              </AuthGuard>
            }
          />

          {/* Single mock interview detail */}
          <Route
            path="/interview/:interviewId"
            element={
              <AuthGuard>
                <MockInterview />
              </AuthGuard>
            }
          />

          <Route
            path="/analytics"
            element={
              <AuthGuard>
                <Analytics />
              </AuthGuard>
            }
          />

          {/* Profile page */}
          <Route
            path="/profile"
            element={
              <AuthGuard>
                <Profile />
              </AuthGuard>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </>
  );
}
