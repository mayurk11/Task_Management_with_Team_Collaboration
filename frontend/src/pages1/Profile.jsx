
import { useState } from "react";
import { getUserById } from "../Data/DummyData";
import {
  User,
  Mail,
  Camera,
  Lock,
  Save,
  Eye,
  EyeOff
} from "lucide-react";

function Profile({ role = "MEMBER" }) {

  // Load the account that actually signed in.
  const storedUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const currentUser = storedUser || getUserById(role === "ADMIN" ? 1 : 2);
  const [profile, setProfile] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    role: currentUser?.role || role
  });

  // Profile image
  const [avatar, setAvatar] = useState("");

  // Password information
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // Show or hide passwords
  const [showPassword, setShowPassword] = useState(false);

  // Handle profile changes
  const handleProfileChange = (e) => {

    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: value
    });

  };

  // Handle password changes
  const handlePasswordChange = (e) => {

    const { name, value } = e.target;

    setPasswordData({
      ...passwordData,
      [name]: value
    });

  };

  // Handle avatar upload
  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert("Image size should be less than 2 MB.");
        return;
      }

      const imageUrl = URL.createObjectURL(file);

      setAvatar(imageUrl);

    }

  };

  // Save profile
  const handleProfileSubmit = (e) => {

    e.preventDefault();

    console.log("Updated Profile:", profile);

    alert("Profile updated successfully! (Frontend demo)");

  };

  // Change password
  const handlePasswordSubmit = (e) => {

    e.preventDefault();

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    console.log("Password change requested");

    alert("Password change UI is working!");

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

  };

  return (

    <div>

      {/* Page Heading */}
      <div className="mb-6">

        <h1 className="text-2xl font-bold text-slate-800">
          My Profile
        </h1>

        <p className="text-slate-500 mt-1">
          Manage your personal information and account settings.
        </p>

      </div>

      {/* Profile Information */}
      <div className="bg-white border rounded-xl shadow-sm p-6 mb-6">

        <h2 className="text-lg font-bold text-slate-800 mb-6">
          Personal Information
        </h2>

        {/* Avatar */}
        <div className="flex items-center gap-5 mb-8">

          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">

            {avatar ? (

              <img
                src={avatar}
                alt="Profile"
                className="w-full h-full object-cover"
              />

            ) : (

              <User size={45} className="text-blue-600" />

            )}

          </div>

          <div>

            <h3 className="font-semibold text-slate-800">
              {profile.name}
            </h3>

            <p className="text-sm text-slate-500 mb-3">
              Upload your profile picture
            </p>

            <label className="inline-flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg cursor-pointer hover:bg-blue-50">

              <Camera size={17} />
              Upload Image

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

            <p className="text-xs text-slate-400 mt-2">
              Maximum image size: 2 MB
            </p>

          </div>

        </div>

        {/* Profile Form */}
        <form onSubmit={handleProfileSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Full Name */}
            <div>

              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>

              <div className="flex items-center border rounded-lg px-3">

                <User size={18} className="text-slate-400" />

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  className="w-full p-3 outline-none"
                  required
                />

              </div>

            </div>

            {/* Email */}
            <div>

              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border rounded-lg px-3">

                <Mail size={18} className="text-slate-400" />

                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full p-3 outline-none bg-slate-50 text-slate-500"
                />

              </div>

            </div>

            {/* Role */}
            <div>

              {/* <label className="block text-sm font-medium text-slate-700 mb-2">
                Account Role
              </label>

              <input
                type="text"
                value={profile.role}
                disabled
                className="w-full border rounded-lg p-3 bg-slate-50 text-slate-500"
              /> */}

            </div>

          </div>

          {/* Save Profile */}
          <div className="flex justify-end border-t mt-6 pt-5">

            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
            >

              <Save size={18} />
              Save Changes

            </button>

          </div>

        </form>

      </div>

      {/* Change Password */}
      <div className="bg-white border rounded-xl shadow-sm p-6">

        <h2 className="text-lg font-bold text-slate-800 mb-2">
          Change Password
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Update your password to keep your account secure.
        </p>

        <form onSubmit={handlePasswordSubmit}>

          <div className="space-y-5">

            {/* Current Password */}
            <div>

              <label className="block text-sm font-medium mb-2">
                Current Password
              </label>

              <div className="flex items-center border rounded-lg px-3">

                <Lock size={18} className="text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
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

            {/* New Password */}
            <div>

              <label className="block text-sm font-medium mb-2">
                New Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
                className="w-full border rounded-lg p-3 outline-blue-500"
                minLength="8"
                required
              />

            </div>

            {/* Confirm Password */}
            <div>

              <label className="block text-sm font-medium mb-2">
                Confirm New Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                className="w-full border rounded-lg p-3 outline-blue-500"
                minLength="8"
                required
              />

            </div>

          </div>

          {/* Change Password Button */}
          <div className="flex justify-end border-t mt-6 pt-5">

            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
            >

              <Lock size={18} />
              Update Password

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Profile;
