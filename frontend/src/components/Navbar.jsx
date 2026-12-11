import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronDown, UserRound, LogOut } from "lucide-react";
import { getUserById } from "../Data/DummyData";

function Navbar({ role }) {
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  let storedUser = null;
  try {
    storedUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    /* invalid session */
  }
  const currentUser = storedUser || getUserById(role === "ADMIN" ? 1 : 2);
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };
  return (
    <header className="sticky top-0 z-30 h-20 min-h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div className="flex items-center bg-slate-100 rounded-lg px-4 w-80">
        <Search size={20} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search projects, tasks..."
          className="bg-transparent outline-none p-3 w-full text-sm"
        />
      </div>
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowProfile((v) => !v)}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
            <UserRound size={22} />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-slate-800">
              {currentUser?.name || "User"}
            </p>
            <p className="text-xs text-slate-500">{role}</p>
          </div>
          {/* <ChevronDown size={18} /> */}
        </button>
        {/* {showProfile && (
          <div className="absolute right-0 top-14 bg-white shadow-lg border rounded-lg w-44 p-2 z-50">
            <button
              type="button"
              onClick={() => {
                setShowProfile(false);
                navigate(
                  role === "ADMIN" ? "/admin/profile" : "/member/profile",
                );
              }}
              className="w-full text-left p-2 hover:bg-slate-100 rounded"
            >
              My Profile
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2 text-left p-2 hover:bg-slate-100 rounded text-red-600"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )} */}
      </div>
    </header>
  );
}
export default Navbar;
