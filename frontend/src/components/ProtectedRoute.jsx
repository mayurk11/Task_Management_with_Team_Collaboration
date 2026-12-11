import { Navigate } from "react-router-dom";
function ProtectedRoute({ allowedRoles, children }) {
  const storedUser = localStorage.getItem("currentUser");
  if (!storedUser) return <Navigate to="/login" replace />;
  let currentUser;
  try { currentUser = JSON.parse(storedUser); } catch {
    localStorage.removeItem("currentUser");
    return <Navigate to="/login" replace />;
  }
  if (!currentUser?.role || !allowedRoles.includes(currentUser.role)) {
    if (currentUser?.role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
    if (currentUser?.role === "MEMBER") return <Navigate to="/member/dashboard" replace />;
    localStorage.removeItem("currentUser");
    return <Navigate to="/login" replace />;
  }
  return children;
}
export default ProtectedRoute;
