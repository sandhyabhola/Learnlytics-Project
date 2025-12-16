'use client';

import { useState } from 'react';

const API = "http://localhost:5000/api";

export default function StudentDetailView({ student, marks, onClose, className }) {

  const [subjects, setSubjects] = useState(marks?.subjects || []);
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [subjectMarks, setSubjectMarks] = useState({});
  const [previewFile, setPreviewFile] = useState(null);

  const [newSubjectName, setNewSubjectName] = useState('');
  const [showAddSubjectForm, setShowAddSubjectForm] = useState(false);
  const [addError, setAddError] = useState('');

  // =============================================
  // 🔵 Upload Answer Sheet to Backend
  // =============================================
  const uploadAnswerSheet = async (subjectIndex, file) => {
    const form = new FormData();
    form.append("file", file);
    form.append("className", className);
    form.append("rollNo", student.rollNo);
    form.append("examType", "answersheet"); // reused exam route

    try {
      const res = await fetch(`${API}/exams/upload`, { method: "POST", body: form });
      const data = await res.json();

      if (data.success) {
        return data.file; // return saved filename
      }
      return null;
    } catch (err) {
      console.error("Upload error:", err);
      return null;
    }
  };

  // =============================================
  // 🔵 When user selects a file
  // =============================================
  const handleFileUpload = async (subjectIndex, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const uploadedName = await uploadAnswerSheet(subjectIndex, file);
    if (!uploadedName) {
      alert("File upload failed.");
      return;
    }

    setUploadedFiles(prev => ({
      ...prev,
      [subjectIndex]: { name: uploadedName }
    }));

    // Attach to our subjects array also
    const updated = [...subjects];
    updated[subjectIndex].answersheet = uploadedName;
    setSubjects(updated);
  };

  // =============================================
  // 🔵 Preview File
  // =============================================
  const handleViewFile = (subjectIndex) => {
    const fileData = uploadedFiles[subjectIndex];
    if (!fileData) return;

    setPreviewFile({
      name: fileData.name,
      url: `${API.replace('/api','')}/uploads/exam-files/${fileData.name}`,
      subjectIndex
    });
  };

  const closePreview = () => setPreviewFile(null);

  // =============================================
  // 🔵 Add Subject
  // =============================================
  const handleAddSubject = () => {
    setAddError('');
    const trimmedName = newSubjectName.trim();
    if (!trimmedName) return setAddError("Subject cannot be empty");

    if (!/^[a-zA-Z\s]+$/.test(trimmedName)) 
      return setAddError("Only alphabets allowed");

    if (subjects.length >= 10) 
      return setAddError("Max 10 subjects allowed");

    if (subjects.find(s => s.subject.toLowerCase() === trimmedName.toLowerCase()))
      return setAddError("Subject already exists");

    const newSub = { subject: trimmedName, mark30: "", answersheet: "" };
    setSubjects([...subjects, newSub]);
    setNewSubjectName('');
    setShowAddSubjectForm(false);
  };

  // =============================================
  // 🔵 Save Marks to Backend
  // =============================================
  const saveMarksToBackend = async () => {
    const preparedSubjects = subjects.map((s, i) => ({
      subject: s.subject,
      mark30: Number(subjectMarks[i] ?? s.mark30 ?? 0),
      answersheet: s.answersheet ?? ""
    }));

    const payload = {
      className,
      rollNo: student.rollNo,
      subjects: preparedSubjects
    };

    try {
      const res = await fetch(`${API}/marks/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        alert("Marks saved successfully!");
        onClose();
      } else {
        alert(data.error || "Failed saving marks.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error.");
    }
  };

  // =============================================
  // 🔵 Delete Subject
  // =============================================
  const handleDeleteSubject = (index) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
  };

  // =============================================
  // UI START
  // =============================================
  return (
    <div className="detail-view-container">

      <div className="detail-view-header">
        <h1 className="detail-view-title">Student Details</h1>
        <button className="close-button" onClick={onClose}>✕</button>
      </div>

      <div className="detail-view-content">

        {/* Student Info */}
        <div className="student-info-section">
          <div className="info-group">
            <label className="info-label">Student Name:</label>
            <p className="info-value">{student.name}</p>
          </div>
          <div className="info-group">
            <label className="info-label">Roll No:</label>
            <p className="info-value">{student.rollNo}</p>
          </div>
        </div>

        <div className="divider-line-detail"></div>

        {/* MARKS TABLE */}
        <div className="marks-section">
          <div className="marks-section-header">
            <h2 className="marks-title">Subject Marks</h2>
            <button className="add-subject-button" onClick={() => setShowAddSubjectForm(!showAddSubjectForm)}>
              Add
            </button>
          </div>

          {showAddSubjectForm && (
            <div className="add-subject-form-container">
              <input
                type="text"
                placeholder="Enter subject name"
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
                className="subject-input"
              />
              <button className="add-subject-confirm-button" onClick={handleAddSubject}>
                Add Subject
              </button>
              <button className="add-subject-cancel-button" onClick={() => { setShowAddSubjectForm(false); setNewSubjectName(""); }}>
                Cancel
              </button>
              {addError && <p className="add-subject-error">{addError}</p>}
            </div>
          )}

          <table className="detail-marks-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Mark/30</th>
                <th>Answer Sheet</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((s, index) => (
                <tr key={index}>
                  <td>{s.subject}</td>

                  <td>
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={subjectMarks[index] || s.mark30 || ""}
                      onChange={(e) => setSubjectMarks(prev => ({ ...prev, [index]: e.target.value }))}
                      className="mark-input"
                    />
                  </td>

                  <td>
                    <div className="answer-sheet-upload-container">
                      {s.answersheet && (
                        <>
                          <span className="file-uploaded-text">{s.answersheet}</span>
                          <button className="answer-sheet-view-button" onClick={() => handleViewFile(index)}>
                            View
                          </button>
                        </>
                      )}

                      {!s.answersheet && (
                        <>
                          <input
                            type="file"
                            id={`file-${index}`}
                            style={{ display: "none" }}
                            accept=".jpg,.png,.jpeg,.pdf,.doc,.docx"
                            onChange={(e) => handleFileUpload(index, e)}
                          />
                          <label htmlFor={`file-${index}`} className="answer-sheet-upload-button">
                            Upload
                          </label>
                        </>
                      )}
                    </div>
                  </td>

                  <td>
                    <button className="delete-subject-button" onClick={() => handleDeleteSubject(index)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* SAVE BUTTON */}
      <button className="back-button" onClick={saveMarksToBackend}>
        ✓ Save Marks
      </button>

      {/* BACK BUTTON */}
      <button className="back-button" onClick={onClose}>
        ← Back to Dashboard
      </button>

      {/* PREVIEW MODAL */}
      {previewFile && (
        <div className="preview-modal-overlay" onClick={closePreview}>
          <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="preview-modal-header">
              <h3 className="preview-modal-title">{previewFile.name}</h3>
              <button className="preview-close-button" onClick={closePreview}>✕</button>
            </div>

            <div className="preview-modal-body">
              {previewFile.name.match(/\.(jpg|jpeg|png)$/i) ? (
                <img src={previewFile.url} alt="" className="preview-image" />
              ) : (
                <p className="preview-unsupported">
                  Preview not available.  
                  <br />
                  File: {previewFile.name}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
