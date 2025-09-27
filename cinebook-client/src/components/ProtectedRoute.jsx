import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // allow only normal users
  if (role?.toLowerCase() !== "user") {
    return <Navigate to="/" replace />;
  }

  return children;
}
