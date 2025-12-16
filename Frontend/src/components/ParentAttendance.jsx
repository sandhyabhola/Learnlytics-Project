import React from "react";
import "./ParentAttendance.css";
import {
  FaHome,
  FaChartBar,
  FaCheckSquare,
  FaBell,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaMoneyBill,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ParentAttendance() {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
  };

  // Dummy attendance data
  const attendanceData = [
    { date: "2025-10-28", status: "Present" },
    { date: "2025-10-29", status: "Absent" },
    { date: "2025-10-30", status: "Present" },
    { date: "2025-10-31", status: "Present" },
  ];

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          <li onClick={() => handleClick("/")}>
            <FaHome /> Dashboard
          </li>
          <li onClick={() => handleClick("/student-performance")}>
            <FaChartBar /> Student Performance
          </li>
          <li onClick={() => handleClick("/attendance")}>
            <FaCheckSquare /> Attendance
          </li>
          <li onClick={() => handleClick("/fee-details")}>
            <FaMoneyBill /> Fee Details
          </li>
          <li onClick={() => handleClick("/notifications")}>
            <FaBell /> Notifications
          </li>
          <li onClick={() => handleClick("/feedback")}>
            <FaEnvelope /> Feedback
          </li>
          <li onClick={() => handleClick("/settings")}>
            <FaCog /> Settings
          </li>
          <li onClick={() => handleClick("/logout")}>
            <FaSignOutAlt /> Logout
          </li>
        </ul>
      </div>

      {/* Attendance Content */}
      <div className="attendance-container">
        <h1>Student Attendance</h1>
        <p className="attendance-description">
          Track your child's daily attendance record below.
        </p>

        <table className="attendance-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.map((record, index) => (
              <tr
                key={index}
                className={
                  record.status === "Present" ? "present" : "absent"
                }
              >
                <td>{record.date}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ParentAttendance;
