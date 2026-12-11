
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout({ role, children }) {

  return (

    <div className="flex min-h-screen bg-slate-100">

      {/* Left Sidebar */}
      <Sidebar role={role} />

      {/* Right Content */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <Navbar role={role} />

        {/* Page Content */}
        <main className="p-6 flex-1">

          {children}

        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;
