import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  CalendarDays,
  BarChart,
  ClipboardList,
  Bell,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    else if (hour < 17) return "Good Afternoon";
    else return "Good Evening";
  };

  return (
    <div className="student-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="profile-section">
          <div className="profile-pic">👩‍🎓</div>
          <h3>{user?.fullName || "Student Name"}</h3>
          <p>{user?.email}</p>
        </div>

        <nav className="sidebar-menu">
          <button onClick={() => navigate("/student-profile")}>
            <User size={18} /> Profile
          </button>
          <button onClick={() => navigate("/course-schedule")}><CalendarDays size={18} /> Course Schedule</button>
          <button onClick={() => navigate("/academic-performance")}><BarChart size={18} /> Academic Performance</button>
          <button onClick={() => navigate("/attendance-dashboard")}><ClipboardList size={18} /> Attendance</button>
          <button onClick={() => navigate("/announcement-dashboard")}><Bell size={18} /> Announcements</button>
          <button onClick={() => navigate("/study-material")}><MessageSquare size={18} /> Study Material</button>
          <button onClick={() => navigate("/feedback")}><MessageSquare size={18} /> Feedback</button>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1>
              {getGreeting()}, {user?.fullName?.split(" ")[0] || "Student"} 👋
            </h1>
            <p>Welcome back to Learnlytics! Here’s what’s happening today.</p>
          </div>
          <Bell className="notif-icon" size={22} />
        </header>

        <section className="overview-section">
          <div className="overview-card">
            <h3>📚 Courses Enrolled</h3>
            <p>5 Active Courses</p>
          </div>
          <div className="overview-card">
            <h3>📈 Attendance</h3>
            <p>92% This Semester</p>
          </div>
          <div className="overview-card">
            <h3>🏆 GPA</h3>
            <p>3.8 / 4.0</p>
          </div>
        </section>

        <section className="announcement-section">
          <h2>📢 Announcements</h2>
          <ul>
            <li><strong>Exam Week</strong> – Mid-term exams start on Nov 5th.</li>
            <li><strong>Workshop</strong> – AI & ML Bootcamp registration open.</li>
            <li><strong>Holiday</strong> – Campus closed on Nov 15th (Diwali).</li>
          </ul>
        </section>

        <section className="timetable-section">
          <h2>📅 Today’s Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Room</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>9:00 AM - 10:00 AM</td>
                <td>Mathematics</td>
                <td>Dr. Sharma</td>
                <td>Room 205</td>
              </tr>
              <tr>
                <td>10:15 AM - 11:15 AM</td>
                <td>Physics</td>
                <td>Prof. Mehta</td>
                <td>Room 108</td>
              </tr>
              <tr>
                <td>11:30 AM - 12:30 PM</td>
                <td>Computer Science</td>
                <td>Mrs. Gupta</td>
                <td>Lab 1</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
