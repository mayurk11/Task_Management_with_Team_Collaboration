import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Workspaces from "./pages/Workspaces";
import WorkspaceDetails from "./pages/WorkspaceDetails";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import CreateTask from "./pages/CreateTask";
import MyTasks from "./pages/MyTasks";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";

function RoleLayout({ allowedRoles, children }) {
  // ProtectedRoute handles missing/invalid users before rendering this layout.
  const rawUser = localStorage.getItem("currentUser");
  let user = null;
  try { user = rawUser ? JSON.parse(rawUser) : null; } catch { user = null; }
  return (
    <ProtectedRoute allowedRoles={allowedRoles}>
      {user ? <DashboardLayout role={user.role}>{children}</DashboardLayout> : null}
    </ProtectedRoute>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin-only routes: every admin page is under /admin. */}
        <Route path="/admin/dashboard" element={<RoleLayout allowedRoles={["ADMIN"]}><Dashboard role="ADMIN" /></RoleLayout>} />
        <Route path="/admin/workspaces" element={<RoleLayout allowedRoles={["ADMIN"]}><Workspaces /></RoleLayout>} />
        <Route path="/admin/workspaces/:id" element={<RoleLayout allowedRoles={["ADMIN"]}><WorkspaceDetails /></RoleLayout>} />
        <Route path="/admin/projects" element={<RoleLayout allowedRoles={["ADMIN"]}><Projects role="ADMIN" /></RoleLayout>} />
        <Route path="/admin/projects/:id" element={<RoleLayout allowedRoles={["ADMIN"]}><ProjectDetails role="ADMIN" /></RoleLayout>} />
        <Route path="/admin/projects/:id/create-task" element={<RoleLayout allowedRoles={["ADMIN"]}><CreateTask /></RoleLayout>} />
        <Route path="/admin/notifications" element={<RoleLayout allowedRoles={["ADMIN"]}><Notifications role="ADMIN" /></RoleLayout>} />
        <Route path="/admin/profile" element={<RoleLayout allowedRoles={["ADMIN"]}><Profile role="ADMIN" /></RoleLayout>} />

        {/* Member-only routes: every member page is under /member. */}
        <Route path="/member/dashboard" element={<RoleLayout allowedRoles={["MEMBER"]}><Dashboard role="MEMBER" /></RoleLayout>} />
        <Route path="/member/tasks" element={<RoleLayout allowedRoles={["MEMBER"]}><MyTasks /></RoleLayout>} />
        <Route path="/member/projects" element={<RoleLayout allowedRoles={["MEMBER"]}><Projects role="MEMBER" /></RoleLayout>} />
        <Route path="/member/projects/:id" element={<RoleLayout allowedRoles={["MEMBER"]}><ProjectDetails role="MEMBER" /></RoleLayout>} />
        <Route path="/member/notifications" element={<RoleLayout allowedRoles={["MEMBER"]}><Notifications role="MEMBER" /></RoleLayout>} />
        <Route path="/member/profile" element={<RoleLayout allowedRoles={["MEMBER"]}><Profile role="MEMBER" /></RoleLayout>} />

        <Route path="*" element={<RoleHomeRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

function RoleHomeRedirect() {
  let user = null;
  try { user = JSON.parse(localStorage.getItem("currentUser") || "null"); } catch { /* invalid session */ }
  if (user?.role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
  if (user?.role === "MEMBER") return <Navigate to="/member/dashboard" replace />;
  return <Navigate to="/login" replace />;
}

export default App;
