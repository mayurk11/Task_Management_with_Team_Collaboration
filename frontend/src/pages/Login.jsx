import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { USERS } from "../Data/DummyData";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckSquare,
  Users,
  ClipboardList,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();
  // Store email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Show or hide password
  const [showPassword, setShowPassword] = useState(false);

  // Handle login form submission
  const handleLogin = (e) => {
  e.preventDefault();

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  // Find user from DummyData.js
  const user = USERS.find(
    (user) =>
      user.email.toLowerCase() === email.trim().toLowerCase() &&
      user.password === password
  );

  // Check credentials
  if (!user) {
    alert("Invalid email or password");
    return;
  }

  // Persist the authenticated demo user for routes and page components.
  localStorage.setItem("currentUser", JSON.stringify(user));

  // Redirect according to user role
  if (user.role === "ADMIN") {
    navigate("/admin/dashboard");
  } 
  else if (user.role === "MEMBER") {
    navigate("/member/dashboard");
  }
  else {
    alert("Invalid user role");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side - Branding */}
        <div className="bg-blue-950 text-white p-10 flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-8">
            <CheckSquare size={38} className="text-blue-400" />
            <h1 className="text-3xl font-bold">TeamTask</h1>
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Task Management &
            <br />
            Team Collaboration
          </h2>

          <p className="text-blue-200 mb-8">
            Manage projects, assign tasks and collaborate with your team.
          </p>

          <div className="flex gap-6 text-blue-300">
            <Users size={48} />
            <ClipboardList size={48} />
            <CheckSquare size={48} />
          </div>

          <p className="mt-10 text-sm text-blue-300">
            Plan • Collaborate • Achieve
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">
            Welcome Back!
          </h2>

          <p className="text-slate-500 mb-8">Login to your account</p>

          <form onSubmit={handleLogin}>
            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-slate-300 rounded-lg px-3">
                <Mail size={18} className="text-slate-400" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <div className="flex items-center border border-slate-300 rounded-lg px-3">
                <Lock size={18} className="text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between mb-6">
              
              <label className="flex items-center gap-2 text-sm text-slate-600">
                {/* <input type="checkbox" className="accent-blue-600" />
                Remember me */}
              </label>

              <button
                type="button"
                className="text-sm text-blue-600 hover:underline"
                onClick={() => alert("Password reset will be added later.")}
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Login
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-slate-600 mt-8">
            Don't have an account?
            <Link
              to="/register"
              className="text-blue-600 font-semibold ml-1 hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
