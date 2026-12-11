import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout({ role, children }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar role={role} />
      <div className="ml-64 min-h-screen flex flex-col">
        <Navbar role={role} />
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
}
export default DashboardLayout;
