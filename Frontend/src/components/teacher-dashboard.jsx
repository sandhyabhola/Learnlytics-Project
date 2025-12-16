'use client';

import { useState, useEffect } from 'react';
import './teacher-dashboard.css';
import StudentDetailView from './student-detail-view';
import { useNavigate } from 'react-router-dom';

const API = "http://localhost:5000/api";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [activeButton, setActiveButton] = useState('Student');
  const [selectedClass, setSelectedClass] = useState('class1');

  // ====== STATES ======
  const [students, setStudents] = useState({
    class1: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, name: '' })),
    class2: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, name: '' })),
    class3: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, name: '' }))
  });

  const [attendance, setAttendance] = useState({
    class1: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, present: false, absent: false })),
    class2: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, present: false, absent: false })),
    class3: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, present: false, absent: false }))
  });

  const [marks, setMarks] = useState({
    class1: Array(50).fill(null).map((_, i) => ({
      rollNo: i + 1,
      subjects: [
        { subject: 'Mathematics', mark30: "", answersheet: "" },
        { subject: 'English', mark30: "", answersheet: "" },
        { subject: 'Science', mark30: "", answersheet: "" }
      ]
    })),
    class2: Array(50).fill(null).map((_, i) => ({
      rollNo: i + 1,
      subjects: [
        { subject: 'Mathematics', mark30: "", answersheet: "" },
        { subject: 'English', mark30: "", answersheet: "" },
        { subject: 'Science', mark30: "", answersheet: "" }
      ]
    })),
    class3: Array(50).fill(null).map((_, i) => ({
      rollNo: i + 1,
      subjects: [
        { subject: 'Mathematics', mark30: "", answersheet: "" },
        { subject: 'English', mark30: "", answersheet: "" },
        { subject: 'Science', mark30: "", answersheet: "" }
      ]
    }))
  });

  const [examFiles, setExamFiles] = useState({
    class1: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, monthlyTest: null, halfYearly: null, annual: null })),
    class2: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, monthlyTest: null, halfYearly: null, annual: null })),
    class3: Array(50).fill(null).map((_, i) => ({ rollNo: i + 1, monthlyTest: null, halfYearly: null, annual: null }))
  });

  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({ rollNo: "", name: "" });
  const [selectedStudentDetail, setSelectedStudentDetail] = useState(null);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  // Feedback & Notices
  const [feedbackStudent, setFeedbackStudent] = useState({ name: "", rollNo: "" });
  const [feedbackText, setFeedbackText] = useState("");
  const [isWritingFeedback, setIsWritingFeedback] = useState(false);
  const [submittedFeedbacks, setSubmittedFeedbacks] = useState([]);
  const [notices, setNotices] = useState([]);

  // ======================================================
  // 🔵 LOAD CLASS DATA ON CLASS CHANGE
  // ======================================================
  useEffect(() => {
    if (selectedClass) {
      loadStudents();
      loadAttendance();
      loadMarks();
    }
  }, [selectedClass]);

  // ================================
// 🔵 FETCH NOTICES FROM BACKEND
// ================================
useEffect(() => {
  loadNotices();
}, []);

const loadNotices = async () => {
  try {
    const res = await fetch(`${API}/notices`);
    const data = await res.json();

    const formatted = data.map(n => ({
      id: n._id,
      title: n.type === "exams" ? "Exam Notice" : 
       n.type === "holidays" ? "Holiday Notice" : "Notice",
      date: n.date || new Date().toISOString().split("T")[0],
      content: n.content,
      uploadedBy: "Admin"
    }));

    setNotices(formatted);
  } catch (err) {
    console.error("Notice load error:", err);
  }
};


  // ======================================================
  // 🔵 FETCH STUDENTS
  // ======================================================
  const loadStudents = async () => {
    try {
      const res = await fetch(`${API}/students/${selectedClass}`);
      const data = await res.json();

      const formatted = Array(50).fill(null).map((_, i) => {
        const s = data.find(x => x.rollNo === i + 1);
        return { rollNo: i + 1, name: s ? s.name : "" };
      });

      setStudents(prev => ({ ...prev, [selectedClass]: formatted }));
    } catch (err) {
      console.error("Student load error:", err);
    }
  };

  // ======================================================
  // 🔵 FETCH ATTENDANCE
  // ======================================================
  const loadAttendance = async () => {
    try {
      const res = await fetch(`${API}/attendance/by-class?className=${selectedClass}`);
      const data = await res.json();

      const formatted = Array(50).fill(null).map((_, i) => {
        const a = data.find(x => x.rollNo === i + 1);
        return { rollNo: i + 1, present: a ? a.present : false, absent: a ? !a.present : false };
      });

      setAttendance(prev => ({ ...prev, [selectedClass]: formatted }));
    } catch (err) {
      console.error("Attendance load error:", err);
    }
  };

  // ======================================================
  // 🔵 FETCH MARKS
  // ======================================================
  const loadMarks = async () => {
    try {
      const res = await fetch(`${API}/marks/class/${selectedClass}`);
      const data = await res.json();

      const formatted = Array(50).fill(null).map((_, i) => {
        const m = data.find(x => x.rollNo === i + 1);
        return m
          ? m
          : {
              rollNo: i + 1,
              subjects: [
                { subject: "Mathematics", mark30: "", answersheet: "" },
                { subject: "English", mark30: "", answersheet: "" },
                { subject: "Science", mark30: "", answersheet: "" }
              ]
            };
      });

      setMarks(prev => ({ ...prev, [selectedClass]: formatted }));
    } catch (err) {
      console.error("Marks load error:", err);
    }
  };

  // ======================================================
  // 🔵 SAVE STUDENT
  // ======================================================
  const handleSaveStudent = async () => {
    const rollNo = parseInt(newStudent.rollNo);

    if (!newStudent.name.trim()) return alert("Enter student name");
    if (!rollNo || rollNo < 1 || rollNo > 50) return alert("Invalid roll number");

    try {
      const res = await fetch(`${API}/students/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          className: selectedClass,
          rollNo,
          name: newStudent.name.trim()
        })
      });

      const data = await res.json();
      if (data.success) {
        loadStudents();
        setIsAddingStudent(false);
        setNewStudent({ rollNo: "", name: "" });
      }
    } catch (error) {
      console.error("Save student error:", error);
    }
  };

  // ======================================================
  // 🔵 SAVE ATTENDANCE
  // ======================================================
  const handleSaveAttendance = async () => {
    try {
      const payload = {
        className: selectedClass,
        attendance: attendance[selectedClass].map(a => ({ rollNo: a.rollNo, present: a.present })),
        date: new Date().toISOString().split("T")[0]
      };

      const res = await fetch(`${API}/attendance/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        setShowSavedMessage(true);
        setTimeout(() => setShowSavedMessage(false), 2500);
      }
    } catch (err) {
      console.error("Save attendance error:", err);
    }
  };

  // ======================================================
  // 🔵 FIX — ADD MISSING FUNCTION (ONLY CHANGE MADE)
  // ======================================================
  const toggleAttend = (rollNo, type) => {
    setAttendance(prev => ({
      ...prev,
      [selectedClass]: prev[selectedClass].map(a =>
        a.rollNo === rollNo
          ? {
              ...a,
              present: type === 'present' ? !a.present : false,
              absent: type === 'absent' ? !a.absent : false
            }
          : a
      )
    }));
  };

  // ======================================================
  // 🔵 FILE UPLOAD
  // ======================================================
  const handleFileUpload = async (rollNo, examType, file) => {
    if (!file) return;

    const form = new FormData();
    form.append("file", file);
    form.append("className", selectedClass);
    form.append("rollNo", rollNo);
    form.append("examType", examType);

    try {
      const res = await fetch(`${API}/exams/upload`, {
        method: "POST",
        body: form
      });

      const data = await res.json();
      if (data.success) {
        setExamFiles(prev => ({
          ...prev,
          [selectedClass]: prev[selectedClass].map(r =>
            r.rollNo === rollNo ? { ...r, [examType]: data.file } : r
          )
        }));
      }
    } catch (err) {
      console.error("File upload error:", err);
    }
  };

  // ======================================================
  // 🔵 RENDER LOGIC
  // ======================================================
  const currentStudents = students[selectedClass] || [];
  const currentAttendance = attendance[selectedClass] || [];
  const currentMarks = marks[selectedClass] || [];

  // Detail view
  if (selectedStudentDetail) {
    return (
      <StudentDetailView
        student={selectedStudentDetail}
        marks={currentMarks.find(m => m.rollNo === selectedStudentDetail.rollNo)}
        onClose={() => setSelectedStudentDetail(null)}
        className={selectedClass}
      />
    );
  }

  const uploadFeedbackToBackend = async () => {
  try {
    const res = await fetch(`${API}/feedback/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: feedbackStudent.name,
        rollNo: feedbackStudent.rollNo,
        message: feedbackText
      })
    });

    const data = await res.json();
    return data ? true : false;
  } catch (err) {
    console.error("Feedback upload error:", err);
    return false;
  }
};




  return (
    <div className="dashboard-container">
      <div className="header">
        <div className="sidebar-title" style={{ color: "#2563eb", fontSize: "24px" }}>
          Teacher Dashboard
        </div>
      </div>

      <div className="main-wrapper">
        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="nav-buttons">
            {["Student", "Attendance", "Mark", "Feedback", "Notice"].map(btn => (
              <button
                key={btn}
                className={`nav-button ${activeButton === btn ? "active" : ""}`}
                onClick={() => setActiveButton(btn)}
              >
                {btn}
              </button>
            ))}
          </div>

          <button className="logout-button" onClick={() => { localStorage.removeItem("user"); navigate('/'); }}>
            Logout
          </button>
        </div>

        {/* CONTENT */}
        <div className="main-content">
          <div className="welcome-section">
            <h1 className="welcome-heading">
              Welcome, <span className="teacher-name">Teacher</span>
            </h1>
            <div className="class-selector">
              <label className="class-label">Class:</label>
              <select className="class-dropdown" value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
                <option value="class1">Class 1</option>
                <option value="class2">Class 2</option>
                <option value="class3">Class 3</option>
              </select>
            </div>
          </div>

          {/* ========================================================================================= */}
          {/* STUDENT TAB */}
          {/* ========================================================================================= */}
          {activeButton === "Student" && (
            <div className="content-section">
              <div className="table-header-container">
                <h2 className="table-title">Student Details</h2>
                <button
                  className="add-student-button"
                  onClick={() => isAddingStudent ? handleSaveStudent() : setIsAddingStudent(true)}
                >
                  {isAddingStudent ? "✓ Save" : "+ Add Student"}
                </button>
              </div>

              {isAddingStudent && (
                <div className="add-student-form">
                  <input
                    type="text"
                    placeholder="Roll No (1-50)"
                    value={newStudent.rollNo}
                    onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value.replace(/[^0-9]/g, "") })}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Student Name"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value.replace(/[^a-zA-Z\s]/g, "") })}
                    className="form-input"
                  />
                  <button className="cancel-button" onClick={() => setIsAddingStudent(false)}>Cancel</button>
                </div>
              )}

              <table className="students-table">
                <thead>
                  <tr><th>Roll No</th><th>Name</th></tr>
                </thead>
                <tbody>
                  {currentStudents.map((s) => (
                    <tr key={s.rollNo}>
                      <td>{s.rollNo}</td>
                      <td>{s.name || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ========================================================================================= */}
          {/* ATTENDANCE */}
          {/* ========================================================================================= */}
          {activeButton === "Attendance" && (
            <div className="content-section">
              <div className="table-header-container">
                <h2 className="table-title">Attendance</h2>
                <button className="save-attendance-button" onClick={handleSaveAttendance}>
                  Save Attendance
                </button>
                {showSavedMessage && <span className="saved-message">✓ Saved</span>}
              </div>

              <table className="attendance-table">
                <thead>
                  <tr><th>Roll No</th><th>Name</th><th>Present</th><th>Absent</th></tr>
                </thead>
                <tbody>
                  {currentAttendance.map((a) => {
                    const student = currentStudents.find(s => s.rollNo === a.rollNo);
                    return (
                      <tr key={a.rollNo}>
                        <td>{a.rollNo}</td>
                        <td>{student?.name || "-"}</td>
                        <td>
                          <input type="checkbox" checked={a.present} onChange={() => toggleAttend(a.rollNo, 'present')} />
                        </td>
                        <td>
                          <input type="checkbox" checked={a.absent} onChange={() => toggleAttend(a.rollNo, 'absent')} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ========================================================================================= */}
          {/* MARK TAB */}
          {/* ========================================================================================= */}
          {activeButton === "Mark" && (
            <div className="content-section">
              <h2 className="table-title">Mark</h2>

              <table className="marks-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Monthly Test</th>
                    <th>Half-Yearly</th>
                    <th>Annual</th>
                  </tr>
                </thead>

                <tbody>
                  {currentStudents.map(student => {
                    const examRecord = examFiles[selectedClass].find(r => r.rollNo === student.rollNo);

                    return (
                      <tr key={student.rollNo}>
                        <td>{student.rollNo}</td>
                        <td>{student.name || "-"}</td>

                        {/* Monthly Test */}
                        <td>
                          <input type="file" onChange={(e) => handleFileUpload(student.rollNo, "monthlyTest", e.target.files[0])} />
                          {examRecord?.monthlyTest && <span>{examRecord.monthlyTest}</span>}
                          <button className="upload-button" onClick={() => setSelectedStudentDetail(student)}>View</button>
                        </td>

                        {/* Half-Yearly */}
                        <td>
                          <input type="file" onChange={(e) => handleFileUpload(student.rollNo, "halfYearly", e.target.files[0])} />
                          {examRecord?.halfYearly && <span>{examRecord.halfYearly}</span>}
                          <button className="upload-button" onClick={() => setSelectedStudentDetail(student)}>View</button>
                        </td>

                        {/* Annual */}
                        <td>
                          <input type="file" onChange={(e) => handleFileUpload(student.rollNo, "annual", e.target.files[0])} />
                          {examRecord?.annual && <span>{examRecord.annual}</span>}
                          <button className="upload-button" onClick={() => setSelectedStudentDetail(student)}>View</button>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ========================================================================================= */}
          {/* FEEDBACK TAB */}
          {/* ========================================================================================= */}
          {activeButton === 'Feedback' && (
            <div className="content-section">
              <h2 className="table-title">Feedback</h2>

              <div className="feedback-section">
                <div className="feedback-inputs-container">
                  <div className="feedback-input-group">
                    <label className="feedback-input-label">Enter student's name</label>
                    <input
                      type="text"
                      placeholder="Student Name"
                      value={feedbackStudent.name}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                        setFeedbackStudent({ ...feedbackStudent, name: value });
                      }}
                      className="feedback-input"
                    />
                  </div>

                  <div className="feedback-input-group">
                    <label className="feedback-input-label">Enter Roll no</label>
                    <input
                      type="text"
                      placeholder="Roll No"
                      value={feedbackStudent.rollNo}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        setFeedbackStudent({ ...feedbackStudent, rollNo: value });
                      }}
                      className="feedback-input"
                    />
                  </div>

                  {(feedbackStudent.name || feedbackStudent.rollNo) && (
                    <button
                      className="feedback-cancel-button"
                      onClick={() => {
                        setFeedbackStudent({ name: '', rollNo: '' });
                        setFeedbackText('');
                        setIsWritingFeedback(false);
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="feedback-chart-box">
                  {isWritingFeedback && (
                    <textarea
                      className="feedback-textarea"
                      placeholder="Write your feedback here..."
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                    />
                  )}

                  <div className="feedback-chart-button-container">
                    <button
  className="feedback-write-button"
  onClick={async () => {
    if (isWritingFeedback) {
  if (feedbackStudent.name && feedbackStudent.rollNo && feedbackText) {

    const success = await uploadFeedbackToBackend();

    if (success) {
      alert("Feedback uploaded!");
      setFeedbackStudent({ name: "", rollNo: "" });
      setFeedbackText("");
      setIsWritingFeedback(false);
    } else {
      alert("Error uploading feedback");
    }
  } else {
    alert("Please fill all fields");
  }
} else {
  setIsWritingFeedback(true);
}

  }}
>
  {isWritingFeedback ? 'Upload' : 'Write'}
</button>

                  </div>
                </div>

                {submittedFeedbacks.length > 0 && (
                  <div className="submitted-feedbacks-container">
                    {submittedFeedbacks.map((feedback) => (
                      <div key={feedback.id} className="feedback-display-box">
                        <div className="feedback-display-header">
                          <p className="feedback-display-name"><strong>Name:</strong> {feedback.name}</p>
                          <p className="feedback-display-rollno"><strong>Roll No:</strong> {feedback.rollNo}</p>
                        </div>
                        <p className="feedback-display-message">{feedback.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================================================= */}
          {/* NOTICE TAB */}
          {/* ========================================================================================= */}
          {activeButton === 'Notice' && (
            <div className="content-section">
              <div className="notice-header">
                <h2 className="table-title">Notice</h2>
                <button className="notice-all-button">All</button>
              </div>

              <div className="notice-display-box">
                {notices.length > 0 ? (
                  notices.map((notice) => (
                    <div key={notice.id} className="notice-box">
                      <div className="notice-header-info">
                        <h3 className="notice-title">{notice.title}</h3>
                        <span className="notice-date">{notice.date}</span>
                      </div>
                      <p className="notice-content">{notice.content}</p>
                      <span className="notice-uploaded-by">Uploaded by: {notice.uploadedBy}</span>
                    </div>
                  ))
                ) : (
                  <div className="empty-notice-box"></div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
