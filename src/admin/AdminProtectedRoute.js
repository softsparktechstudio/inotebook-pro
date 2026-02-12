import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
  const admin = localStorage.getItem("adminAuth");

  return admin === "true" ? children : <Navigate to="/admin-login" />;
};

export default AdminProtectedRoute;
