import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaChartBar,
  FaCheckSquare,
  FaMoneyBill,
  FaBell,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./StudentPerformance.css";

const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];

// --- Your real subject data (kept intact)
const sampleYearlySubjectData = {
  2025: {
    half: [
      { subject: "Arts", Pass: 2100, Fail: 100, NotAttended: 10, avg: 78 },
      { subject: "English", Pass: 2700, Fail: 90, NotAttended: 10, avg: 83 },
      { subject: "Maths", Pass: 5300, Fail: 100, NotAttended: 10, avg: 92 },
      { subject: "Phys.ed", Pass: 2100, Fail: 10, NotAttended: 0, avg: 83 },
      { subject: "Science", Pass: 1600, Fail: 2, NotAttended: 0, avg: 90 },
    ],
    annual: [
      { subject: "Arts", Pass: 2150, Fail: 90, NotAttended: 5, avg: 79 },
      { subject: "English", Pass: 2750, Fail: 80, NotAttended: 5, avg: 84 },
      { subject: "Maths", Pass: 5400, Fail: 80, NotAttended: 5, avg: 93 },
      { subject: "Phys.ed", Pass: 2150, Fail: 8, NotAttended: 2, avg: 84 },
      { subject: "Science", Pass: 1650, Fail: 1, NotAttended: 0, avg: 91 },
    ],
    quiz: [
      { month: "Jan", score: 80 },
      { month: "Feb", score: 82 },
      { month: "Mar", score: 84 },
      { month: "Apr", score: 83 },
      { month: "May", score: 86 },
    ],
  },
};

const tabMeta = [
  { id: "half", label: "Half-Yearly Test" },
  { id: "annual", label: "Annual Test" },
  { id: "quiz", label: "Quiz Test" },
  { id: "overall", label: "Overall Performance" },
];

const smallFade = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

const StudentPerformance = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("half");
  const [year, setYear] = useState(2025);

  const handleClick = (path) => navigate(path);

  const yearData = sampleYearlySubjectData[year];
  const subjectAverages = useMemo(() => {
    if (!yearData) return [];
    const halfAvg = yearData.half.reduce((s, x) => s + x.avg, 0) / yearData.half.length;
    const annualAvg = yearData.annual.reduce((s, x) => s + x.avg, 0) / yearData.annual.length;
    const quizAvg = yearData.quiz.reduce((s, x) => s + x.score, 0) / yearData.quiz.length;
    return { halfAvg, annualAvg, quizAvg };
  }, [yearData]);

  const gaugeValue = useMemo(() => {
    if (!yearData) return 0;
    if (activeTab === "half") return Math.round(subjectAverages.halfAvg);
    if (activeTab === "annual") return Math.round(subjectAverages.annualAvg);
    if (activeTab === "quiz") return Math.round(subjectAverages.quizAvg);
    return Math.round((subjectAverages.halfAvg + subjectAverages.annualAvg + subjectAverages.quizAvg) / 3);
  }, [activeTab, subjectAverages, yearData]);

  const chartData = useMemo(() => {
    if (!yearData) return [];
    if (activeTab === "half" || activeTab === "annual") return yearData[activeTab];
    if (activeTab === "quiz") return yearData.quiz;
    return yearData.half.map((h) => {
      const a = yearData.annual.find((x) => x.subject === h.subject);
      const avg = Math.round((h.avg + (a?.avg || 0)) / 2);
      return { subject: h.subject, avg };
    });
  }, [yearData, activeTab]);

  const topSubjects = useMemo(() => {
    return ["English", "Maths", "Science"].map((s) => {
      const hv = yearData?.half.find((x) => x.subject === s);
      const av = yearData?.annual.find((x) => x.subject === s);
      const avg = Math.round(((hv?.avg || 0) + (av?.avg || 0)) / 2);
      return { name: s, avg };
    });
  }, [yearData]);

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

      {/* Performance Dashboard Content */}
      <div className="perf-wrap">
        <div className="perf-toprow">
          <div className="tabs">
            {tabMeta.map((t) => (
              <button
                key={t.id}
                className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="year-select">
            <label>Year</label>
            <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subject tiles */}
        <div className="tiles-row">
          {topSubjects.map((s, i) => (
            <motion.div
              className="tile"
              key={s.name}
              initial="hidden"
              animate="visible"
              variants={smallFade}
              transition={{ delay: i * 0.1 }}
            >
              <div className="tile-left">
                <div className="tile-icon">📘</div>
                <div>
                  <div className="tile-subject">{s.name}</div>
                  <div className="tile-score">{s.avg}%</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main chart section */}
        <div className="main-grid">
          <motion.div
            className="chart-card large"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="card-head">
              <h4>
                {activeTab === "overall"
                  ? "Overall Summary"
                  : "Examination Result By Batch"}
              </h4>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={340}>
                {activeTab === "quiz" ? (
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#2563eb" />
                  </LineChart>
                ) : (
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="Pass" fill="#0ea5e9" />
                    <Bar dataKey="Fail" fill="#a78bfa" />
                    <Bar dataKey="NotAttended" fill="#c7d2fe" />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Gauge summary */}
          <motion.div className="side-column" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="gauge-card">
              <h5>Average Score</h5>
              <div style={{ width: 160, margin: "auto" }}>
                <CircularProgressbar
                  value={gaugeValue}
                  text={`${gaugeValue}%`}
                  styles={buildStyles({
                    textColor: "#0f172a",
                    pathColor: gaugeValue > 85 ? "#10b981" : "#3b82f6",
                    trailColor: "#e6eef9",
                  })}
                />
              </div>
              <div className="gauge-desc">Based on {year}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default StudentPerformance;
