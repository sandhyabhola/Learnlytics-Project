import React, { useState } from "react";
import { FaUser, FaLock, FaBell, FaPalette, FaSignOutAlt } from "react-icons/fa";
import "./ParentSettingsDashboard.css";
import { useNavigate } from "react-router-dom";

const ParentSettingsDashboard = () => {
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);
  const navigate = useNavigate();

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  const toggleNotifications = () => setNotifications(!notifications);
  const handleLogout = () => navigate("/"); // Redirects to home page

  return (
    <div className={`parent-settings-vertical ${theme}`}>
      {/* Header */}
      <header className="settings-header-vertical">
        <h1>⚙️ Parent Settings Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </header>

      <div className="settings-list">
        {/* Profile Settings */}
        <div className="settings-card-vertical">
          <h2><FaUser className="icon blue" /> Profile Settings</h2>
          <form className="settings-form">
            <label>Parent Name</label>
            <input type="text" placeholder="Enter your name" />
            <label>Email</label>
            <input type="email" placeholder="example@email.com" />
            <button className="btn primary">Save Changes</button>
          </form>
        </div>

        {/* Change Password */}
        <div className="settings-card-vertical">
          <h2><FaLock className="icon red" /> Change Password</h2>
          <form className="settings-form">
            <label>Old Password</label>
            <input type="password" />
            <label>New Password</label>
            <input type="password" />
            <button className="btn danger">Update Password</button>
          </form>
        </div>

        {/* Theme Settings */}
        <div className="settings-card-vertical">
          <h2><FaPalette className="icon purple" /> Theme Settings</h2>
          <p>Switch between Light and Dark mode</p>
          <button onClick={toggleTheme} className="btn toggle">
            {theme === "light" ? "🌙 Enable Dark Mode" : "☀️ Enable Light Mode"}
          </button>
        </div>

        {/* Notification Settings */}
        <div className="settings-card-vertical">
          <h2><FaBell className="icon yellow" /> Notifications</h2>
          <p>Enable or disable college notifications</p>
          <button
            onClick={toggleNotifications}
            className={`btn ${notifications ? "success" : "muted"}`}
          >
            {notifications ? "🔔 Notifications On" : "🔕 Notifications Off"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentSettingsDashboard;
