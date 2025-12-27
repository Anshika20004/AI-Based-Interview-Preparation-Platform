// src/components/Guards/AuthGuard.jsx  (path jahan tum rakhti ho)
import { Navigate } from "react-router-dom";

export default function AuthGuard({ children }) {
  const token = localStorage.getItem("token");

  // agar login nahi hai → login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // agar login hai → jo bhi andar diya hai (Dashboard / Interview etc.)
  return children;
}

