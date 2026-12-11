
import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckSquare } from "lucide-react";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(formData);
    alert("Registration UI is working!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

        <div className="flex justify-center items-center gap-2 mb-6">
          <CheckSquare className="text-blue-600" size={35} />
          <h1 className="text-2xl font-bold text-slate-800">
            TeamTask
          </h1>
        </div>

        <h2 className="text-2xl font-bold text-center mb-2">
          Create Account
        </h2>

        <p className="text-center text-slate-500 mb-6">
          Join TeamTask and start collaborating
        </p>

        <form onSubmit={handleRegister}>

          <div className="space-y-4">

            <input
              name="name"
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-blue-500"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-blue-500"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-blue-500"
              required
            />

            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg outline-blue-500"
              required
            />

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg mt-6"
          >
            Register
          </button>

        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          Already have an account?

          <Link
            to="/login"
            className="text-blue-600 font-semibold ml-1"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
