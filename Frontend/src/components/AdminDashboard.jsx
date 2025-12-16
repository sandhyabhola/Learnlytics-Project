'use client';

import { ArrowRight, Check, CreditCard, FileText, LogOut, MessageSquare, Users, X } from 'lucide-react';
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API = "http://localhost:5000/api";

export default function AdminDashboard() {
  const navigate = useNavigate()
  
  // ====== UI STATES ======
  const [showParentModal, setShowParentModal] = useState(false)
  const [showTeacherModal, setShowTeacherModal] = useState(false)
  const [showTuitionTeacherModal, setShowTuitionTeacherModal] = useState(false)
  const [parentSuccess, setParentSuccess] = useState(false)
  const [teacherSuccess, setTeacherSuccess] = useState(false)
  const [tuitionTeacherSuccess, setTuitionTeacherSuccess] = useState(false)
  const [showAdminPortal, setShowAdminPortal] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [adminName, setAdminName] = useState("John Doe")

  // ====== DATA STATES ======
  const [selectedClass, setSelectedClass] = useState("class1")
  const [students, setStudents] = useState([])
  const [attendanceData, setAttendanceData] = useState([])
  const [marksData, setMarksData] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [notices, setNotices] = useState({ exams: [], holidays: [] })

  // ====== VIEW STATES ======
  const [showMonthlyMarksView, setShowMonthlyMarksView] = useState(false)
  const [showHalfYearlyMarksView, setShowHalfYearlyMarksView] = useState(false)
  const [showAnnualMarksView, setShowAnnualMarksView] = useState(false)
  const [showAttendanceView, setShowAttendanceView] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [activeNoticeFilter, setActiveNoticeFilter] = useState("exams")
  const [noticeTextarea, setNoticeTextarea] = useState("")

  // ====== FORM STATES ======
  const [parentFormData, setParentFormData] = useState({ studentRegNo: "", parentName: "", gmailId: "", password: "", })
  const [teacherFormData, setTeacherFormData] = useState({ gmailId: "", password: "", })
  const [tuitionTeacherFormData, setTuitionTeacherFormData] = useState({ gmailId: "", password: "", })

  // ====== AUTH CHECK ======
  useEffect(() => {
    const user = localStorage.getItem("user")
    // if (!user) navigate("/login")
  }, [navigate])

  // ====== FETCH DATA ======
  useEffect(() => {
    if (selectedClass) {
      fetchClassData();
    }
  }, [selectedClass]);

  useEffect(() => {
    fetchFeedbacks();
    fetchNotices();
  }, []);

  const fetchClassData = async () => {
    try {
      const resStudents = await fetch(`${API}/students/${selectedClass}`);
      const dataStudents = await resStudents.json();
      const formattedStudents = Array(50).fill(null).map((_, i) => {
          const s = dataStudents.find(x => x.rollNo === i + 1);
          return { rollNo: i + 1, name: s ? s.name : "" };
      });
      setStudents(formattedStudents);

      const resAtt = await fetch(`${API}/attendance/by-class?className=${selectedClass}`);
      const dataAtt = await resAtt.json();
      setAttendanceData(dataAtt);

      const resMarks = await fetch(`${API}/marks/class/${selectedClass}`);
      const dataMarks = await resMarks.json();
      setMarksData(dataMarks);
    } catch (error) { console.error("Error fetching class data:", error); }
  };

  const fetchFeedbacks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/feedback");
      const data = await res.json();
      if (Array.isArray(data)) setFeedbacks(data);
    } catch (error) { console.error("Error fetching feedbacks:", error); }
  };

  const fetchNotices = async () => {
  try {
    const res = await fetch(`${API}/notices`);
    const data = await res.json();

    const examNotices = data
      .filter(n => n.type === "exams")
      .map(n => n.content);

    const holidayNotices = data
      .filter(n => n.type === "holidays")
      .map(n => n.content);

    setNotices({
      exams: examNotices,
      holidays: holidayNotices
    });

  } catch (error) {
    console.error("Error fetching notices:", error);
  }
};


  // ====== HANDLERS ======
  const handleParentInputChange = (e) => { const { name, value } = e.target; setParentFormData(prev => ({ ...prev, [name]: value })); }
  const handleTeacherInputChange = (e) => { const { name, value } = e.target; setTeacherFormData(prev => ({ ...prev, [name]: value })); }
  const handleTuitionTeacherInputChange = (e) => { const { name, value } = e.target; setTuitionTeacherFormData(prev => ({ ...prev, [name]: value })); }

  const handleParentSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API}/auth/create-user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parentFormData.gmailId, password: parentFormData.password, role: "Parent", parentName: parentFormData.parentName, studentRegNo: parentFormData.studentRegNo }),
      });
      if (response.ok) {
        setParentSuccess(true);
        setTimeout(() => { setParentFormData({ studentRegNo: "", parentName: "", gmailId: "", password: "" }); setShowParentModal(false); setParentSuccess(false); setShowAdminPortal(true); }, 2000);
      }
    } catch (error) { console.error(error); }
  };

  const handleTeacherSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await fetch(`${API}/auth/create-user`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: teacherFormData.gmailId, password: teacherFormData.password, role: "Teacher" }) });
        if (response.ok) { setTeacherSuccess(true); setTimeout(() => { setTeacherFormData({ gmailId: "", password: "" }); setShowTeacherModal(false); setTeacherSuccess(false); setShowAdminPortal(true); }, 2000); }
    } catch (error) { console.error(error); }
  };

  const handleTuitionTeacherSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await fetch(`${API}/auth/create-user`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: tuitionTeacherFormData.gmailId, password: tuitionTeacherFormData.password, role: "Tuition Teacher" }) });
        if (response.ok) { setTuitionTeacherSuccess(true); setTimeout(() => { setTuitionTeacherFormData({ gmailId: "", password: "" }); setShowTuitionTeacherModal(false); setTuitionTeacherSuccess(false); setShowAdminPortal(true); }, 2000); }
    } catch (error) { console.error(error); }
  };

  const goToAdminDashboard = () => { setShowParentModal(false); setShowTeacherModal(false); setShowTuitionTeacherModal(false); setShowAdminPortal(true); setActiveSection("home"); }
  const handleLogout = () => { localStorage.removeItem("user"); setShowAdminPortal(false); setActiveSection("home"); navigate("/login"); }

  const handleViewMonthlyMarks = (rollNo) => { setSelectedStudent({ rollNo }); setShowMonthlyMarksView(true) }
  const handleViewHalfYearlyMarks = (rollNo) => { setSelectedStudent({ rollNo }); setShowHalfYearlyMarksView(true) }
  const handleViewAnnualMarks = (rollNo) => { setSelectedStudent({ rollNo }); setShowAnnualMarksView(true) }
  const handleViewAttendance = (rollNo) => { setSelectedStudent({ rollNo }); setShowAttendanceView(true) }

  const handleNoticeUpload = async () => {
  if (noticeTextarea.trim()) {

    // 1️⃣ send to backend
    await fetch(`${API}/notices/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: activeNoticeFilter,  // "exams" or "holidays"
        content: noticeTextarea,
      })
    });

    // 2️⃣ reload all notices from backend so Admin table gets updated
    fetchNotices();

    // 3️⃣ reset textarea
    setNoticeTextarea("");
  }
};


  const getStudentName = (rollNo) => { const s = students.find(st => st.rollNo === rollNo); return s && s.name ? s.name : "-"; }
  const getStudentMarks = (rollNo) => { return marksData.find(m => m.rollNo === rollNo)?.subjects || []; }
  const getAttendanceStats = (rollNo) => { const att = attendanceData.find(a => a.rollNo === rollNo); return att ? (att.present ? "Present" : "Absent") : "-"; }


  // ====== RENDER ADMIN PORTAL ======
  if (showAdminPortal) {
    return (
      <div className="admin-container">
        {/* SIDEBAR */}
        <div className="admin-sidebar">
          <div className="sidebar-header">
             <div className="sidebar-title">Admin Portal</div>
          </div>
          
          <nav className="sidebar-nav">
            <button className={`nav-button ${activeSection === "home" ? "nav-button_active" : ""}`} onClick={() => setActiveSection("home")}>
              <Users size={20} /> Home
            </button>
            <button className={`nav-button ${activeSection === "details" ? "nav-button_active" : ""}`} onClick={() => setActiveSection("details")}>
              <FileText size={20} /> Student Details
            </button>
            <button className={`nav-button ${activeSection === "fees" ? "nav-button_active" : ""}`} onClick={() => setActiveSection("fees")}>
              <CreditCard size={20} /> Student Fees
            </button>
            <button className={`nav-button ${activeSection === "feedback" ? "nav-button_active" : ""}`} onClick={() => setActiveSection("feedback")}>
              <MessageSquare size={20} /> Feedback
            </button>
            <button className={`nav-button ${activeSection === "notice" ? "nav-button_active" : ""}`} onClick={() => setActiveSection("notice")}>
              <FileText size={20} /> Notice
            </button>
          </nav>

          <div className="sidebar-footer">
             <button className="logout-button" onClick={handleLogout}>
               <LogOut size={20} /> Logout
             </button>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="admin-main">
          {/* FIXED HEADER */}
          <header className="admin-header">
            <div className="header-content">
                <h1 className="admin-welcome">Welcome, <span className="admin-name">{adminName}</span></h1>
            </div>
            <div className="class-selector">
                 <label className="class-label">Class:</label>
                 <select className="class-dropdown" value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
                    <option value="class1">Class 1</option>
                    <option value="class2">Class 2</option>
                    <option value="class3">Class 3</option>
                 </select>
            </div>
          </header>

          {/* SCROLLABLE CONTENT */}
          <div className="admin-content">
            {/* HOME SECTION */}
            {activeSection === "home" && (
              <div className="section-container">
                 <h2 className="section-title">Manage your school administration efficiently</h2>
              </div>
            )}

            {/* STUDENT DETAILS SECTION */}
            {activeSection === "details" && (
              <div className="section-container">
                <h2 className="section-title">Student Details ({selectedClass})</h2>
                <div className="table-wrapper">
                  <div className="table-scroll">
                    <table className="data-table">
                      <thead className="table-header">
                        <tr>
                          <th className="table-cell">Roll No</th>
                          <th className="table-cell">Name</th>
                          <th className="table-cell table-center">Monthly Test</th>
                          <th className="table-cell table-center">Half-Yearly</th>
                          <th className="table-cell table-center">Annual</th>
                          <th className="table-cell table-center">Attendance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((student) => (
                          <tr key={student.rollNo} className="table-row">
                            <td className="table-cell">{student.rollNo}</td>
                            <td className="table-cell">{student.name || "-"}</td>
                            <td className="table-cell table-center"><button className="view-button" onClick={() => handleViewMonthlyMarks(student.rollNo)}>View</button></td>
                            <td className="table-cell table-center"><button className="view-button" onClick={() => handleViewHalfYearlyMarks(student.rollNo)}>View</button></td>
                            <td className="table-cell table-center"><button className="view-button" onClick={() => handleViewAnnualMarks(student.rollNo)}>View</button></td>
                            <td className="table-cell table-center"><button className="view-button" onClick={() => handleViewAttendance(student.rollNo)}>View</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* FEES SECTION */}
            {activeSection === "fees" && (
              <div className="section-container">
                <h2 className="section-title">Student Fees</h2>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead className="table-header">
                      <tr>
                        <th className="table-cell">Roll No</th>
                        <th className="table-cell">Name</th>
                        <th className="table-cell">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student.rollNo} className="table-row">
                          <td className="table-cell">{student.rollNo}</td>
                          <td className="table-cell">{student.name || "-"}</td>
                          <td className="table-cell">-</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* FEEDBACK SECTION */}
            {activeSection === "feedback" && (
              <div className="feedback-container">
                <h2 className="section-title">Feedback</h2>
                <div className="feedback-card">
                    {feedbacks.length > 0 ? feedbacks.map((fb, i) => (
                        <div key={i} style={{background: 'var(--bg_secondary)', padding: '16px', marginBottom: '12px', borderRadius: '8px', border: '1px solid var(--border_color)'}}>
                           <strong style={{color: 'var(--blue_primary)'}}>{fb.name} ({fb.rollNo})</strong>

                            <p style={{marginTop: '8px', color: 'var(--text_secondary)'}}>{fb.message}</p>
                        </div>
                    )) : <p style={{color: 'var(--text_tertiary)'}}>No feedback available.</p>}
                </div>
              </div>
            )}

            {/* NOTICE SECTION */}
            {activeSection === "notice" && (
              <div className="section-container">
                <h2 className="section-title">Notices</h2>
                <div className="notice-card">
                   <div className="notice-filter-buttons">
                      <button className={`notice-filter-btn ${activeNoticeFilter === "exams" ? "notice-filter-active" : ""}`} onClick={() => setActiveNoticeFilter("exams")}>Exams</button>
                      <button className={`notice-filter-btn ${activeNoticeFilter === "holidays" ? "notice-filter-active" : ""}`} onClick={() => setActiveNoticeFilter("holidays")}>Holidays</button>
                   </div>
                   
                   <textarea 
                      className="notice-textarea"
                      placeholder="Write notice here..." 
                      value={noticeTextarea} 
                      onChange={(e) => setNoticeTextarea(e.target.value)}
                   />
                   
                   <div className="notice-action-buttons">
                      <button className="notice-action-btn notice-upload-btn" onClick={handleNoticeUpload}>Upload Notice</button>
                   </div>

                   <div className="notice-columns-container">
                      <div className="notice-column">
                         <h3 className="notice-column-title">Latest Notices</h3>
                         <div className="notice-items-list">
                            {notices[activeNoticeFilter].length > 0 ? (
                                notices[activeNoticeFilter].map((notice, index) => (
                                <div key={index} className="notice-item">
                                    <p className="notice-item-text">{notice}</p>
                                </div>
                                ))
                            ) : (
                                <p className="notice-empty-text">No {activeNoticeFilter} notices yet</p>
                            )}
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MODALS */}
        {(showMonthlyMarksView || showHalfYearlyMarksView || showAnnualMarksView) && selectedStudent && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3 className="modal-title">{showMonthlyMarksView ? "Monthly Test" : showHalfYearlyMarksView ? "Half-Yearly" : "Annual"} Marks</h3>
                <button className="modal-close" onClick={() => { setShowMonthlyMarksView(false); setShowHalfYearlyMarksView(false); setShowAnnualMarksView(false); }}><X size={20} /></button>
              </div>
              <div className="modal-body">
                  <div className="modal-info">
                     <div className="info-group"><span className="info-label">Name</span><span className="info-value">{getStudentName(selectedStudent.rollNo)}</span></div>
                     <div className="info-group"><span className="info-label">Roll No</span><span className="info-value">{selectedStudent.rollNo}</span></div>
                  </div>
                  <table className="data-table modal-table">
                    <thead className="table-header"><tr><th className="table-cell">Subject</th><th className="table-cell">Mark</th></tr></thead>
                    <tbody>
                        {getStudentMarks(selectedStudent.rollNo).map((subj, idx) => (
                            <tr key={idx} className="table-row">
                                <td className="table-cell">{subj.subject}</td>
                                <td className="table-cell">{subj.mark30 || "-"}</td> 
                            </tr>
                        ))}
                    </tbody>
                  </table>
              </div>
            </div>
          </div>
        )}

        {showAttendanceView && selectedStudent && (
            <div className="modal-overlay">
                <div className="modal-content">
                    <div className="modal-header">
                        <h3 className="modal-title">Attendance Record</h3>
                        <button className="modal-close" onClick={() => setShowAttendanceView(false)}><X size={20} /></button>
                    </div>
                    <div className="modal-body">
                        <div className="modal-info">
                            <div className="info-group"><span className="info-label">Name</span><span className="info-value">{getStudentName(selectedStudent.rollNo)}</span></div>
                            <div className="info-group"><span className="info-label">Status</span><span className="info-value info-highlight">{getAttendanceStats(selectedStudent.rollNo)}</span></div>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>
    )
  }

  // ====== LANDING PAGE VIEW ======
  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
         <header className="dashboard-header">
            <h1 className="dashboard-title">School Admin Portal</h1>
            <p className="dashboard-subtitle">Select your role to continue</p>
         </header>
         
         <div className="button-grid">
            <button className="account-button" onClick={() => setShowParentModal(true)}>
                <Users size={32} />
                <span className="button-title">Parent</span>
                <span className="button-description">Access student progress & fees</span>
            </button>
            <button className="account-button teacher-button" onClick={() => setShowTeacherModal(true)}>
                <Users size={32} />
                <span className="button-title">Teacher</span>
                <span className="button-description">Manage classes & marks</span>
            </button>
            <button className="account-button tuition-button" onClick={() => setShowTuitionTeacherModal(true)}>
                <Users size={32} />
                <span className="button-title">Tuition Teacher</span>
                <span className="button-description">Specialized coaching access</span>
            </button>
         </div>
         
         <button className="dashboard-button" onClick={goToAdminDashboard}>
            Go to Admin Dashboard <ArrowRight size={16} />
         </button>
      </div>

      {/* REGISTRATION MODALS (Keep consistent styling classes) */}
      {showParentModal && (
        <div className="modal-overlay">
            <div className="modal-content modal-form">
                <div className="modal-header"><h2 className="modal-title">Parent Registration</h2><button className="modal-close" onClick={() => setShowParentModal(false)}><X /></button></div>
                <form onSubmit={handleParentSubmit} className="modal-form-content">
                    <input className="form-input" name="parentName" placeholder="Parent Name" value={parentFormData.parentName} onChange={handleParentInputChange} required />
                    <input className="form-input" name="studentRegNo" placeholder="Student Reg No" value={parentFormData.studentRegNo} onChange={handleParentInputChange} required />
                    <input className="form-input" name="gmailId" type="email" placeholder="Email" value={parentFormData.gmailId} onChange={handleParentInputChange} required />
                    <input className="form-input" name="password" type="password" placeholder="Password" value={parentFormData.password} onChange={handleParentInputChange} required />
                    <button type="submit" className="form-submit-button">Register</button>
                </form>
                {parentSuccess && <div className="success-message"><div className="success-icon"><Check /></div><h3 className="success-title">Account Created!</h3></div>}
            </div>
        </div>
      )}
      
      {showTeacherModal && (
         <div className="modal-overlay">
            <div className="modal-content modal-form">
                <div className="modal-header"><h2 className="modal-title">Teacher Registration</h2><button className="modal-close" onClick={() => setShowTeacherModal(false)}><X /></button></div>
                 <form onSubmit={handleTeacherSubmit} className="modal-form-content">
                    <input className="form-input" name="gmailId" type="email" placeholder="Email" value={teacherFormData.gmailId} onChange={handleTeacherInputChange} required />
                    <input className="form-input" name="password" type="password" placeholder="Password" value={teacherFormData.password} onChange={handleTeacherInputChange} required />
                    <button type="submit" className="form-submit-button">Register</button>
                </form>
                {teacherSuccess && <div className="success-message"><div className="success-icon"><Check /></div><h3 className="success-title">Account Created!</h3></div>}
            </div>
         </div>
      )}

      {showTuitionTeacherModal && (
         <div className="modal-overlay">
            <div className="modal-content modal-form">
                <div className="modal-header"><h2 className="modal-title">Tuition Teacher Registration</h2><button className="modal-close" onClick={() => setShowTuitionTeacherModal(false)}><X /></button></div>
                 <form onSubmit={handleTuitionTeacherSubmit} className="modal-form-content">
                    <input className="form-input" name="gmailId" type="email" placeholder="Email" value={tuitionTeacherFormData.gmailId} onChange={handleTuitionTeacherInputChange} required />
                    <input className="form-input" name="password" type="password" placeholder="Password" value={tuitionTeacherFormData.password} onChange={handleTuitionTeacherInputChange} required />
                    <button type="submit" className="form-submit-button">Register</button>
                </form>
                {tuitionTeacherSuccess && <div className="success-message"><div className="success-icon"><Check /></div><h3 className="success-title">Account Created!</h3></div>}
            </div>
         </div>
      )}
    </div>
  );
}
