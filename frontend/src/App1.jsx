import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/register";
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
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  return (
    <ProtectedRoute allowedRoles={allowedRoles}>
      <DashboardLayout role={user.role}>{children}</DashboardLayout>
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

        <Route path="/admin/dashboard" element={<RoleLayout allowedRoles={["ADMIN"]}><Dashboard role="ADMIN" /></RoleLayout>} />
        <Route path="/member/dashboard" element={<RoleLayout allowedRoles={["MEMBER"]}><Dashboard role="MEMBER" /></RoleLayout>} />

        {/* Admin-only workspace and task creation pages */}
        <Route path="/workspaces" element={<RoleLayout allowedRoles={["ADMIN"]}><Workspaces /></RoleLayout>} />
        <Route path="/workspaces/:id" element={<RoleLayout allowedRoles={["ADMIN"]}><WorkspaceDetails /></RoleLayout>} />
        <Route path="/projects/:id/create-task" element={<RoleLayout allowedRoles={["ADMIN"]}><CreateTask /></RoleLayout>} />

        {/* Both roles can view projects; UI actions depend on the logged-in role. */}
        <Route path="/projects" element={<RoleLayout allowedRoles={["ADMIN", "MEMBER"]}><Projects /></RoleLayout>} />
        <Route path="/projects/:id" element={<RoleLayout allowedRoles={["ADMIN", "MEMBER"]}><ProjectDetails /></RoleLayout>} />

        <Route path="/member/tasks" element={<RoleLayout allowedRoles={["MEMBER"]}><MyTasks /></RoleLayout>} />
        <Route path="/admin/notifications" element={<RoleLayout allowedRoles={["ADMIN"]}><Notifications role="ADMIN" /></RoleLayout>} />
        <Route path="/member/notifications" element={<RoleLayout allowedRoles={["MEMBER"]}><Notifications role="MEMBER" /></RoleLayout>} />
        <Route path="/admin/profile" element={<RoleLayout allowedRoles={["ADMIN"]}><Profile role="ADMIN" /></RoleLayout>} />
        <Route path="/member/profile" element={<RoleLayout allowedRoles={["MEMBER"]}><Profile role="MEMBER" /></RoleLayout>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
