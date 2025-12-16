import React from "react";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import "./ParentLogoutDashboard.css";

const ParentLogoutDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear session (optional)
    localStorage.removeItem("parentToken");
    sessionStorage.clear();

    // Redirect to home
    navigate("/");
  };

  return (
    <div className="logout-dashboard">
      <div className="logout-container">
        <FaSignOutAlt className="logout-icon" />
        <h2>Are you sure you want to log out?</h2>
        <p>
          Logging out will end your current session and take you back to the
          home page.
        </p>

        <div className="logout-buttons">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
          <button className="cancel-btn" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentLogoutDashboard;
