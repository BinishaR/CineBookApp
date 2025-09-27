import { Navigate } from "react-router-dom";

export default function AdminProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // allow only admins
  if (role?.toLowerCase() !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

