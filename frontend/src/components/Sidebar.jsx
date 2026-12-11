import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, BriefcaseBusiness, FolderKanban, Bell, UserRound, ListTodo, LogOut, CheckSquare } from "lucide-react";

function Sidebar({ role }) {
  const navigate = useNavigate();
  const prefix = role === "ADMIN" ? "/admin" : "/member";
  const menuItems = [
    { name: "Dashboard", path: `${prefix}/dashboard`, icon: LayoutDashboard },
    ...(role === "ADMIN" ? [{ name: "Workspaces", path: "/admin/workspaces", icon: BriefcaseBusiness }] : [{ name: "My Tasks", path: "/member/tasks", icon: ListTodo }]),
    { name: "Projects", path: `${prefix}/projects`, icon: FolderKanban },
    { name: "Notifications", path: `${prefix}/notifications`, icon: Bell },
    { name: "Profile", path: `${prefix}/profile`, icon: UserRound },
  ];
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    // Clear legacy session keys if an earlier version stored them.
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-slate-900 text-white flex flex-col overflow-y-auto">
      <div className="h-20 min-h-20 flex items-center justify-center gap-2 border-b border-slate-700">
        <CheckSquare size={30} className="text-blue-400" />
        <h1 className="text-2xl font-bold">TeamFlow</h1>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return <li key={item.name}><NavLink to={item.path} end className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}><Icon size={20} /><span>{item.name}</span></NavLink></li>;
          })}
        </ul>
      </nav>
      <div className="p-4 border-t border-slate-700">
        <button type="button" onClick={handleLogout} className="flex items-center gap-3 text-slate-300 hover:text-white px-4 py-3 w-full rounded-lg hover:bg-slate-800">
          <LogOut size={20} />Logout
        </button>
      </div>
    </aside>
  );
}
export default Sidebar;
