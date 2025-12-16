// ==============================================
//  PARENT DASHBOARD — MERGED COMPONENTS FILE
//  Components Included:
//  - StudentPerformance
//  - AttendanceDashboard
//  - ParentFeeDetails
//  - ParentNotification
//  - ParentFeedback
//  - StudentFeedback
//  All exported as named components.
// ==============================================

import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FaChartBar,
  FaCheckSquare,
  FaMoneyBill,
  FaBell,
  FaEnvelope,
  FaCommentDots,
  FaSignOutAlt
} from "react-icons/fa";

import "./ParentDashboard.css";

// ============================================================
// ===================== 1. STUDENT PERFORMANCE ===============
// ============================================================

const StudentPerformance = () => {

  const navigate = useNavigate();
  const handleClick = (path) => {
    navigate(path);
  };

  const subjects = [
    { name: "English", monthly: 72, half: 78, annual: 82, avg: 77.3 },
    { name: "Mathematics", monthly: 58, half: 62, annual: 65, avg: 61.7 },
    { name: "Social Studies", monthly: 85, half: 88, annual: 90, avg: 87.7 },
    { name: "Computer Science", monthly: 68, half: 72, annual: 75, avg: 71.6 },
    { name: "Science", monthly: 62, half: 66, annual: 70, avg: 66.0 },
  ];

  const performance = [
    { title: "Monthly Exam", score: 345, total: 500, percent: 69.0 },
    { title: "Half-Yearly Exam", score: 366, total: 500, percent: 73.2 },
    { title: "Annual Exam", score: 382, total: 500, percent: 76.4 },
  ];

  const lowSubjects = subjects.filter((s) => s.avg < 70);

  return (
    <div className="studentperf-layout">

      <div className="parentdashboard-sidebar">
        <ul>
          <li onClick={() => handleClick("/student-performance")}><FaChartBar /> Student Performance</li>
          <li onClick={() => handleClick("/attendance")}><FaCheckSquare /> Attendance</li>
          <li onClick={() => handleClick("/fee-details")}><FaMoneyBill /> Fee Details</li>
          <li onClick={() => handleClick("/notifications")}><FaBell /> Notifications</li>
          <li onClick={() => handleClick("/feedback")}><FaEnvelope /> Feedback</li>
          <li onClick={() => handleClick("/student-feedback")}><FaCommentDots /> Student Feedback</li>
          <li onClick={() => handleClick("/logout")}><FaSignOutAlt /> Logout</li>
        </ul>
      </div>

      <div className="performance-container">

        <div className="card">
          <h2>Subject-wise Performance</h2>
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Monthly</th>
                <th>Half-Yearly</th>
                <th>Annual</th>
                <th>Average %</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((sub, i) => (
                <tr key={i}>
                  <td>{sub.name}</td>
                  <td>{sub.monthly}/100</td>
                  <td>{sub.half}/100</td>
                  <td>{sub.annual}/100</td>
                  <td>
                    <span className={`avg-tag ${
                      sub.avg < 60 ? "red" :
                      sub.avg < 75 ? "yellow" :
                      "blue"
                    }`}>
                      {sub.avg}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card summary">
          <h2>Overall Performance Summary</h2>

          <div className="summary-boxes">
            {performance.map((p, i) => (
              <div className="summary-card" key={i}>
                <h3>{p.title}</h3>
                <p>{p.score} / {p.total}</p>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${p.percent}%` }}
                  ></div>
                </div>
                <span>{p.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card improvement">
          <h2>Areas for Improvement</h2>

          {lowSubjects.map((s, i) => (
            <div className="improve-item" key={i}>
              <span>{s.name}</span>
              <span className="low-score">Average: {s.avg}%</span>
              <span className="badge">Needs Improvement</span>
            </div>
          ))}

          <p className="recommend">
            Focus on the subjects listed above. Consider extra practice or doubt clearing with teachers.
          </p>
        </div>

      </div>
    </div>
  );
};
// ============================================================
// ===================== 2. ATTENDANCE DASHBOARD ==============
// ============================================================

const fetchAttendanceData = async (studentId, week) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    summary: {
      startDate: "2025-10-27",
      endDate: "2025-10-31",
      present: 18,
      absent: 2,
      totalClasses: 22,
      attendanceRate: 90,
    },

    subjects: [
      { name: "Mathematics", days: ["P", "P", "A", "P", "P"], attended: 4, percentage: 80 },
      { name: "Science", days: ["P", "P", "P", "P", "A"], attended: 4, percentage: 80 },
      { name: "English", days: ["P", "P", "P", "P", "P"], attended: 5, percentage: 100 },
      { name: "Social Studies", days: ["P", "A", "P", "P", "P"], attended: 4, percentage: 80 },
      { name: "Computer Science", days: ["P", "P", "P", "P", "P"], attended: 5, percentage: 100 },
      { name: "Hindi", days: ["P", "P", "P", "A", "P"], attended: 4, percentage: 80 },
    ],
  };
};

const AttendanceDashboard = ({ studentId, week }) => {

  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleClick = (route) => {
    window.location.href = route;
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAttendanceData(studentId, week);
        setAttendance(data);
      } catch (err) {
        setError("Failed to fetch attendance data.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [studentId, week]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  const { summary, subjects } = attendance;

  return (
    <div className="parent-dashboard">

      <div className="parentdashboard-sidebar">
        <ul>
          <li onClick={() => handleClick("/student-performance")}><FaChartBar /> Student Performance</li>
          <li onClick={() => handleClick("/attendance")}><FaCheckSquare /> Attendance</li>
          <li onClick={() => handleClick("/fee-details")}><FaMoneyBill /> Fee Details</li>
          <li onClick={() => handleClick("/notifications")}><FaBell /> Notifications</li>
          <li onClick={() => handleClick("/feedback")}><FaEnvelope /> Feedback</li>
          <li onClick={() => handleClick("/student-feedback")}><FaCommentDots /> Student Feedback</li>
          <li onClick={() => handleClick("/logout")}><FaSignOutAlt /> Logout</li>
        </ul>
      </div>

      <div className="attendance-dashboard">

        <div className="header">
          <button className="nav-btn">←</button>
          <h2>{summary.startDate} - {summary.endDate}</h2>
          <button className="nav-btn">→</button>
        </div>

        <div className="stats-container">
          <div className="stat present">Present <span>{summary.present}</span></div>
          <div className="stat absent">Absent <span>{summary.absent}</span></div>
        </div>

        <div className="attendance-rate">
          <h3>Overall Attendance Rate</h3>
          <h1>{summary.attendanceRate}%</h1>
          <p>Total Classes: {summary.totalClasses}</p>
        </div>
        <div className="table-container">
          <h3>Weekly Attendance by Subject</h3>

          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Mon</th>
                <th>Tue</th>
                <th>Wed</th>
                <th>Thu</th>
                <th>Fri</th>
                <th>Attended</th>
                <th>%</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((subj) => (
                <tr key={subj.name}>
                  <td>{subj.name}</td>

                  {subj.days.map((status, i) => (
                    <td key={i} className={`status ${status.toLowerCase()}`}>
                      {status}
                    </td>
                  ))}

                  <td>{subj.attended}</td>
                  <td>{subj.percentage}%</td>
                </tr>
              ))}
            </tbody>

          </table>

          <div className="legend">
            <p><span className="status p">P</span> Present</p>
            <p><span className="status a">A</span> Absent</p>
          </div>

        </div>
      </div>
    </div>
  );
};
// ============================================================
// ===================== 3. PARENT FEE DETAILS =================
// ============================================================

const ParentFeeDetails = () => {

  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  const parentId = localStorage.getItem("parentId");

  const handleClick = (path) => {
    window.location.href = path;
  };

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/fees/parent/${parentId}`
        );
        setFees(response.data);
      } catch (error) {
        console.error("Error fetching fee details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFees();
  }, [parentId]);

  if (loading) {
    return <div className="feedetails-loading">Loading fee details...</div>;
  }

  return (
    <div className="feedetails-layout">

      <div className="parentdashboard-sidebar">
        <ul>
          <li onClick={() => handleClick("/student-performance")}><FaChartBar /> Student Performance</li>
          <li onClick={() => handleClick("/attendance")}><FaCheckSquare /> Attendance</li>
          <li onClick={() => handleClick("/fee-details")}><FaMoneyBill /> Fee Details</li>
          <li onClick={() => handleClick("/notifications")}><FaBell /> Notifications</li>
          <li onClick={() => handleClick("/feedback")}><FaEnvelope /> Feedback</li>
          <li onClick={() => handleClick("/student-feedback")}><FaCommentDots /> Student Feedback</li>
          <li onClick={() => handleClick("/logout")}><FaSignOutAlt /> Logout</li>
        </ul>
      </div>

      <div className="feedetails-root">

        <div className="feedetails-dashboard">

          <h2 className="feedetails-section-title">Student Fee Details</h2>

          <div className="feedetails-table-container">
            <table className="feedetails-table">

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
                {fees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="feedetails-no-data">No fee details available.</td>
                  </tr>
                ) : (
                  fees.map((fee) => (
                    <tr key={fee._id}>
                      <td>{fee.term}</td>
                      <td>{fee.totalAmount}</td>
                      <td>{fee.paidAmount}</td>
                      <td>
                        {fee.dueDate
                          ? new Date(fee.dueDate).toLocaleDateString("en-GB")
                          : ""}
                      </td>
                      <td className={`feedetails-status ${fee.status?.toLowerCase().replace(/\s+/g, "-")}`}>
                        {fee.status}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>

    </div>
  );
};
// ============================================================
// ===================== 4. PARENT NOTIFICATIONS ==============
// ============================================================

const ParentNotification = () => {

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const parentId = localStorage.getItem("parentId");

  const handleClick = (path) => {
    window.location.href = path;
  };

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/notifications/parent/${parentId}`
        );
        setNotifications(response.data);
      } catch (error) {
        console.error("Error fetching parent notifications:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, [parentId]);

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((note) => note.category === filter);

  if (loading) {
    return <div className="loading">Loading notifications...</div>;
  }

  return (
    <div className="notification-layout">

      {/* Sidebar */}
      <div className="parentdashboard-sidebar">
        <ul>
          <li onClick={() => handleClick("/student-performance")}><FaChartBar /> Student Performance</li>
          <li onClick={() => handleClick("/attendance")}><FaCheckSquare /> Attendance</li>
          <li onClick={() => handleClick("/fee-details")}><FaMoneyBill /> Fee Details</li>
          <li onClick={() => handleClick("/notifications")}><FaBell /> Notifications</li>
          <li onClick={() => handleClick("/feedback")}><FaEnvelope /> Feedback</li>
          <li onClick={() => handleClick("/student-feedback")}><FaCommentDots /> Student Feedback</li>
          <li onClick={() => handleClick("/logout")}><FaSignOutAlt /> Logout</li>
        </ul>
      </div>

      {/* Notification Main Area */}
      <div className="parent-notification-dashboard">

        <h2 className="dashboard-title">🔔 Student Notification Dashboard</h2>

        <div className="filter-buttons">
          {["All", "Exam", "Holiday", "General"].map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? "active" : ""}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="notification-grid">
          {filteredNotifications.length === 0 ? (

            <p className="no-notifications">
              No notifications found for this category.
            </p>

          ) : (
            filteredNotifications.map((note) => (
              <div key={note._id} className="notification-card">

                <div className="notification-date">
                  {new Date(note.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                  })}
                </div>

                <h3 className="notification-title">{note.title}</h3>

                <p className="notification-message">
                  {note.message}
                </p>

                <div className="notification-actions">

                  <button
                    className="btn-view"
                    onClick={() => window.open(note.link, "_blank")}
                  >
                    📄 View Details
                  </button>

                  <button
                    className="btn-remind"
                    onClick={() => alert(`🔔 Reminder set for: ${note.title}`)}
                  >
                    ⏰ Remind Me
                  </button>

                </div>

              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
};
// ============================================================
// ====================== 5. PARENT FEEDBACK ===================
// ============================================================

const ParentFeedback = () => {

  const [feedback, setFeedback] = useState({ comments: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFeedback({ ...feedback, comments: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClick = (path) => {
    window.location.href = path;
  };

  return (
    <div className="parentdashboard-container">

      {/* Sidebar */}
      <div className="parentdashboard-sidebar">
        <ul>
          <li onClick={() => handleClick("/student-performance")}><FaChartBar /> Student Performance</li>
          {/* <li onClick={() => handleClick("/attendance")}><FaCheckSquare /> Attendance</li> */}
          <li onClick={() => handleClick("/fee-details")}><FaMoneyBill /> Fee Details</li>
          <li onClick={() => handleClick("/notifications")}><FaBell /> Notifications</li>
          <li onClick={() => handleClick("/feedback")}><FaEnvelope /> Feedback</li>
          <li onClick={() => handleClick("/student-feedback")}><FaCommentDots /> Student Feedback</li>
          <li onClick={() => handleClick("/logout")}><FaSignOutAlt /> Logout</li>
        </ul>
      </div>

      <motion.div
        className="pf-container-page"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="pf-title-text">Parent Feedback Form</h2>

        {!submitted ? (
          <motion.form
            className="pf-form-box"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >

            <div className="pf-section-block">
              <label className="pf-label">Additional Comments:</label>
              <textarea
                rows="4"
                placeholder="Enter your feedback..."
                value={feedback.comments}
                onChange={handleChange}
                className="pf-textarea"
              />
            </div>

            <motion.button
              type="submit"
              className="pf-submit-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Submit Feedback
            </motion.button>

          </motion.form>
        ) : (
          <motion.div
            className="pf-thankyou"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >

            <h3 className="pf-thankyou-title">Thank you for your feedback! 💙</h3>
            <p className="pf-thankyou-text">
              Your valuable insights help us improve.
            </p>

          </motion.div>
        )}

      </motion.div>

    </div>
  );
};
// ============================================================
// ====================== 6. STUDENT FEEDBACK ==================
// ============================================================

const StudentFeedback = () => {

  const [feedbackList, setFeedbackList] = useState([]);

  const handleClick = (path) => {
    window.location.href = path;
  };

  return (
    <div className="parentdashboard-container">

      {/* Sidebar */}
      <div className="parentdashboard-sidebar">
        <ul>
          <li onClick={() => handleClick("/student-performance")}><FaChartBar /> Student Performance</li>
          <li onClick={() => handleClick("/attendance")}><FaCheckSquare /> Attendance</li>
          <li onClick={() => handleClick("/fee-details")}><FaMoneyBill /> Fee Details</li>
          <li onClick={() => handleClick("/notifications")}><FaBell /> Notifications</li>
          <li onClick={() => handleClick("/feedback")}><FaEnvelope /> Feedback</li>
          <li onClick={() => handleClick("/student-feedback")}><FaCommentDots /> Student Feedback</li>
          <li onClick={() => handleClick("/logout")}><FaSignOutAlt /> Logout</li>
        </ul>
      </div>

      {/* Main Feedback Section */}
      <div className="sf-wrapper">

        <div className="sf-container">
          <h1 className="sf-header">Teacher Feedback</h1>

          <div className="sf-content">

            {feedbackList.length === 0 ? (
              <p className="sf-no-feedback">No feedback available</p>
            ) : (
              <div className="sf-items">
                {feedbackList.map((item, index) => (
                  <div key={index} className="sf-item">

                    <div className="sf-meta">
                      <span className="sf-subject">{item.subject}</span>
                      <span className="sf-date">{item.date}</span>
                    </div>

                    <p className="sf-text">{item.comment}</p>

                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
// ============================================================
// ======================= EXPORT ALL ==========================
// ============================================================

export {
  StudentPerformance,
  AttendanceDashboard,
  ParentFeeDetails,
  ParentNotification,
  ParentFeedback,
  StudentFeedback
};
export default StudentPerformance;