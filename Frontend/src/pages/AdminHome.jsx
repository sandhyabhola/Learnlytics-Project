import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminHome.css"; // optional, if you already have it

const AdminHome = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#060820",
        color: "white",
        height: "100vh",
        textAlign: "center",
        paddingTop: "80px",
      }}
    >
      <h1>Admin Dashboard</h1>
      <p>Manage user accounts and access control</p>

      <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "50px" }}>
        <div className="admin-card" style={cardStyle("blue")}>
          <h3>Create Parent Account</h3>
          <p>Add new parent users to the system</p>
        </div>

        <div className="admin-card" style={cardStyle("purple")}>
          <h3>Create Teacher Account</h3>
          <p>Add new teacher users to the system</p>
        </div>

        <div className="admin-card" style={cardStyle("orange")}>
          <h3>Create Tuition Teacher</h3>
          <p>Add new tuition teacher users to the system</p>
        </div>
      </div>

      <button
        style={{
          marginTop: "60px",
          padding: "10px 25px",
          backgroundColor: "#2962ff",
          border: "none",
          color: "white",
          borderRadius: "6px",
          cursor: "pointer",
        }}
        onClick={() => navigate("/admin-portal")}
      >
        Go to Admin Portal
      </button>
    </div>
  );
};

const cardStyle = (color) => ({
  backgroundColor: "#0b102a",
  padding: "30px",
  width: "280px",
  borderRadius: "10px",
  boxShadow: `0 0 15px rgba(0,0,0,0.3)`,
  borderTop: `4px solid ${color}`,
});

export default AdminHome;
