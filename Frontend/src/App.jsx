import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🟣 Main Dashboards
import Dashboard from "./components/Dashboard";
// import Signup from "./components/Signup";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import TeacherDashboard from "./components/teacher-dashboard";

import ParentDashboard from "./components/ParentDashboard";
import AdminDashboard from "./components/AdminDashboard";

// 🟣 Student & Parent Modules
import StudentPerformance from "./components/StudentPerformance";
import FeeDetails from "./components/FeeDetails";
import ParentFeedback from "./components/ParentFeedback";
import ParentAttendance from "./components/ParentAttendance";
import ParentSettingsDashboard from "./components/ParentSettingsDashboard";
import ParentNotificationDashboard from "./components/ParentNotificationDashboard";
import ParentLogoutDashboard from "./components/ParentLogoutDashboard";
import StudentProfile from "./components/StudentProfile";

// 🟣 Teacher & Course Modules
import AttendanceDashboard from "./components/AttendanceDashboard";
import AnnouncementDashboard from "./components/AnnouncementDashboard";
import Courseschedule from "./components/Courseschedule";
import StudyMaterial from "./components/Studymaterial";
import Feedback from "./components/Feedback";
import AcademicPerformance from "./components/AcademicPerformance";

// 🟣 Admin Modules
import AdminStudentDetails from "./components/AdminStudentDetails"; // ✅ New route

function App() {
  return (
    <Router>
      <Routes>
        {/* Main User Flow */}
        <Route path="/" element={<Dashboard />} />
        {/* <Route path="/signup" element={<Signup />} /> */}
        <Route path="/login" element={<Login />} />

        {/* Student Dashboards */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/student-performance" element={<StudentPerformance />} />
        <Route path="/fee-details" element={<FeeDetails />} />
        <Route path="/student-profile" element={<StudentProfile />} />

        {/* Parent Dashboards */}
        <Route path="/parent-dashboard" element={<ParentDashboard />} />
        <Route path="/feedback" element={<ParentFeedback />} />
        <Route path="/attendance" element={<ParentAttendance />} />
        <Route path="/settings" element={<ParentSettingsDashboard />} />
        <Route path="/notifications" element={<ParentNotificationDashboard />} />
        <Route path="/logout" element={<ParentLogoutDashboard />} />

        {/* Teacher Dashboards */}
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="/attendance-dashboard" element={<AttendanceDashboard />} />
        <Route path="/announcement-dashboard" element={<AnnouncementDashboard />} />
        <Route path="/course-schedule" element={<Courseschedule />} />
        <Route path="/study-material" element={<StudyMaterial />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/academic-performance" element={<AcademicPerformance />} />

        {/* Admin Dashboards */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route
          path="/admin-dashboard/student-details"
          element={<AdminStudentDetails />}
        />
      </Routes>
    </Router>
  );
}

export default App;
