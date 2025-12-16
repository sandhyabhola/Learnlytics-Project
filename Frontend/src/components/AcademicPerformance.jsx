import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  User,
  CalendarDays,
  BarChart,
  ClipboardList,
  Bell,
  MessageSquare,
  LogOut,
} from "lucide-react";
import "./AcademicPerformance.css";

const DUMMY_PERFORMANCE = {
  labels: ["Sem1", "Sem2", "Sem3", "Sem4"],
  halfYearly: [72, 78, 74, 80],
  annual: [70, 76, 75, 82],
  quiz: [68, 80, 79, 81],
};

const AcademicPerformance = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [performance, setPerformance] = useState(DUMMY_PERFORMANCE);
  const [perfLoading, setPerfLoading] = useState(false);
  const [perfError, setPerfError] = useState(null);
  const [courses, setCourses] = useState([]);
  const [coursesError, setCoursesError] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  // Axios instance
  const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE || "http://localhost:5000",
    timeout: 8000,
  });

  // Fetch performance data
  useEffect(() => {
    if (!user) return;
    let isMounted = true;
    const studentId = user?.id || user?._id || user?.studentId;

    async function fetchPerformance() {
      try {
        setPerfLoading(true);
        setPerfError(null);
        const endpoints = [
          `/api/student/${studentId}/performance`,
          `/api/performance/${studentId}`,
        ];
        if (user?.role === "admin")
          endpoints.unshift(`/api/admin/student/${studentId}/performance`);

        let data = null;
        for (const ep of endpoints) {
          try {
            const res = await api.get(ep, {
              headers: user?.token
                ? { Authorization: `Bearer ${user.token}` }
                : {},
            });
            if (res?.data && typeof res.data === "object") {
              data = res.data;
              break;
            }
          } catch {
            // try next
          }
        }

        if (!isMounted) return;

        if (!data) {
          setPerfError(
            "Could not fetch performance from server — showing demo data."
          );
          setPerformance(DUMMY_PERFORMANCE);
        } else {
          const normalized = {
            labels: data.labels || data.periods || DUMMY_PERFORMANCE.labels,
            halfYearly:
              data.halfYearly ||
              data.half_yearly ||
              DUMMY_PERFORMANCE.halfYearly,
            annual: data.annual || data.yearly || DUMMY_PERFORMANCE.annual,
            quiz: data.quiz || data.quizzes || DUMMY_PERFORMANCE.quiz,
          };
          setPerformance(normalized);
        }
      } catch {
        setPerfError("Error loading performance data.");
        setPerformance(DUMMY_PERFORMANCE);
      } finally {
        if (isMounted) setPerfLoading(false);
      }
    }

    fetchPerformance();
    return () => {
      isMounted = false;
    };
  }, [user]);

  // Fetch enrolled courses
  useEffect(() => {
    if (!user) return;
    let isMounted = true;
    const studentId = user?.id || user?._id || user?.studentId;

    async function fetchCourses() {
      try {
        const endpoint =
          user?.role === "admin"
            ? `/api/admin/student/${studentId}/courses`
            : `/api/student/${studentId}/courses`;

        const res = await api.get(endpoint, {
          headers: user?.token
            ? { Authorization: `Bearer ${user.token}` }
            : {},
        });

        if (!isMounted) return;
        setCourses(res.data?.courses || res.data || []);
      } catch {
        if (!isMounted) return;
        setCoursesError("Failed to load courses (showing demo).");
        setCourses([
          { id: "c1", title: "Mathematics" },
          { id: "c2", title: "Physics" },
          { id: "c3", title: "Computer Science" },
        ]);
      }
    }

    fetchCourses();
    return () => {
      isMounted = false;
    };
  }, [user]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  // Compute average performance
  const overallSeries = useMemo(() => {
    if (!performance) return [];
    const { labels = [], halfYearly = [], annual = [], quiz = [] } =
      performance || {};
    const len = Math.max(
      labels.length,
      halfYearly.length,
      annual.length,
      quiz.length
    );
    const result = [];
    for (let i = 0; i < len; i++) {
      const a = Number(halfYearly[i] ?? 0);
      const b = Number(annual[i] ?? 0);
      const c = Number(quiz[i] ?? 0);
      const avg = Math.round(((a + b + c) / 3) * 10) / 10;
      result.push(isNaN(avg) ? 0 : avg);
    }
    return result;
  }, [performance]);

  // Generate sparkline SVG path
  const makeSparklinePath = (data, width = 520, height = 140) => {
    if (!data?.length) return "";
    const max = Math.max(...data, 100);
    const min = Math.min(...data, 0);
    const step = width / Math.max(1, data.length - 1);
    const points = data.map((v, i) => {
      const x = i * step;
      const normalized = (v - min) / (max - min || 1);
      const y = height - normalized * height;
      return `${x},${y}`;
    });
    return "M " + points.join(" L ");
  };

  return (
    <div className="student-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div>
          <div className="profile-section">
            <div className="profile-pic">👩‍🎓</div>
            <h3>{user?.fullName || "Student Name"}</h3>
            <p>{user?.email || "student@example.com"}</p>
          </div>

          <nav className="sidebar-menu">
            <button onClick={() => navigate("/student-profile")}>
              <User size={18} /> Profile
            </button>
            <button onClick={() => navigate("/course-schedule")}>
              <CalendarDays size={18} /> Course Schedule
            </button>
            <button onClick={() => navigate("/academic-performance")}>
              <BarChart size={18} /> Academic Performance
            </button>
            <button onClick={() => navigate("/attendance-dashboard")}>
              <ClipboardList size={18} /> Attendance
            </button>
            <button onClick={() => navigate("/announcement-dashboard")}>
              <Bell size={18} /> Announcements
            </button>
            <button onClick={() => navigate("/feedback")}>
              <MessageSquare size={18} /> Feedback
            </button>
          </nav>
        </div>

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
            <p>Welcome back to Learnlytics! Here's your performance summary.</p>
          </div>
          <Bell className="notif-icon" size={22} />
        </header>

        {/* Overview */}
        <section className="overview-section">
          <div className="overview-card">
            <h3>📚 Courses Enrolled</h3>
            <p>
              {courses?.length
                ? `${courses.length} Active`
                : "Loading..."}
            </p>
            {coursesError && <small className="muted">{coursesError}</small>}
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

        {/* Performance */}
        <section className="performance-section">
          <h2>📊 Student Performance</h2>

          {perfLoading && <p>Loading performance...</p>}
          {perfError && <p className="error-text">{perfError}</p>}

          <div className="performance-grid">
            <div className="perf-card">
              <h4>Half-Yearly Exam</h4>
              <ul>
                {performance.labels.map((lbl, i) => (
                  <li key={lbl}>
                    <strong>{lbl}:</strong> {performance.halfYearly[i]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="perf-card">
              <h4>Annual Exam</h4>
              <ul>
                {performance.labels.map((lbl, i) => (
                  <li key={lbl}>
                    <strong>{lbl}:</strong> {performance.annual[i]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="perf-card">
              <h4>Quiz Test</h4>
              <ul>
                {performance.labels.map((lbl, i) => (
                  <li key={lbl}>
                    <strong>{lbl}:</strong> {performance.quiz[i]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="perf-card perf-graph-card">
              <h4>Overall Performance (Average)</h4>
              <div className="sparkline-wrap">
                <svg viewBox="0 0 520 140" className="sparkline">
                  {overallSeries.length ? (
                    <path
                      d={makeSparklinePath(overallSeries, 520, 140)}
                      fill="none"
                      stroke="rgb(140,0,130)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <text x="10" y="70" fill="#999">
                      No data available
                    </text>
                  )}
                </svg>
                <div className="chart-legend">
                  {performance.labels.map((lbl, i) => (
                    <span key={lbl} className="legend-item">
                      <strong>{lbl}:</strong> {overallSeries[i]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AcademicPerformance;
