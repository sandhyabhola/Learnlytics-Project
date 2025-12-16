import React, { useEffect, useState } from "react";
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
import "./FeeDetails.css";
import { useNavigate } from "react-router-dom";

function FeeDetails() {
  const navigate = useNavigate();

  // ✅ Define states
  const [feeRecords, setFeeRecords] = useState([]);
  const [selectedSection, setSelectedSection] = useState("Fee Details");

  // ✅ Handle navigation
  const handleClick = (path) => {
    navigate(path);
  };

  // ✅ Load fee data
  useEffect(() => {
    const data = [
      {
        term: "Term 1 - 2025",
        totalAmount: 25000,
        paidAmount: 25000,
        dueDate: "2025-04-15",
        status: "Paid",
      },
      {
        term: "Term 2 - 2025",
        totalAmount: 27000,
        paidAmount: 20000,
        dueDate: "2025-08-15",
        status: "Pending",
      },
      {
        term: "Term 3 - 2025",
        totalAmount: 28000,
        paidAmount: 0,
        dueDate: "2025-12-20",
        status: "Not Released",
      },
    ];
    setFeeRecords(data);
  }, []);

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

      {/* Main Content */}
      <div className="main-content">
        <h1 className="main-heading">Welcome to Learnlytics</h1>
        <p className="sub-quote">
          “Parents are not only their first teacher but their entire life’s
          teacher.”
        </p>

        {/* ✅ Render Fee Details Section */}
        {selectedSection === "Fee Details" && (
          <div className="fee-section">
            <h2 className="fee-title">Student Fee Details</h2>
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Term</th>
                  <th>Total Amount (₹)</th>
                  <th>Paid Amount (₹)</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {feeRecords.map((record, index) => (
                  <tr key={index}>
                    <td>{record.term}</td>
                    <td>{record.totalAmount}</td>
                    <td>{record.paidAmount}</td>
                    <td>{record.dueDate}</td>
                    <td
                      className={
                        record.status === "Paid"
                          ? "status-paid"
                          : record.status === "Pending"
                          ? "status-pending"
                          : "status-not-released"
                      }
                    >
                      {record.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default FeeDetails;
