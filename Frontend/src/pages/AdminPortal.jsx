import React, { useState, useEffect } from "react";
import "./AdminPortal.css";
import { getStudentsByClass } from "../utils/mockApi";

export default function AdminPortal(){
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=> {
    if(!selectedClass) return;
    setLoading(true);
    getStudentsByClass(selectedClass).then(data=>{
      setStudents(data);
      setLoading(false);
    }).catch(()=> { setStudents([]); setLoading(false); });
  }, [selectedClass]);

  return (
    <div className="admin-portal-wrap">
      <aside className="sidebar">
        <div className="brand">Admin Portal</div>
        <nav className="nav">
          <button className="nav-item active">Student Details</button>
          <button className="nav-item">Exam AnswerSheet</button>
          <button className="nav-item">Fee Structure</button>
          <button className="nav-item">Feedback</button>
        </nav>
      </aside>

      <main className="portal-main">
        <header className="portal-header">
          <div>
            <h1>Welcome, <span className="accent">John Doe</span></h1>
            <p className="muted">Manage your school administration efficiently</p>
          </div>

          <div className="class-select">
            <label>Class:</label>
            <select value={selectedClass} onChange={(e)=>setSelectedClass(e.target.value)}>
              <option value="">Select...</option>
              {Array.from({length:10}).map((_,i)=> <option key={i} value={`Class-${i+1}`}>Class {i+1}</option>)}
            </select>
          </div>
        </header>

        <section className="content-card">
          <h2>Student Details</h2>

          {!selectedClass && <p className="muted">Choose a class to view students and marks.</p>}

          {selectedClass && (
            <div className="table-wrap">
              <table className="students-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Monthly Test Mark</th>
                    <th>Half-Yearly Mark</th>
                    <th>Annual Mark</th>
                    <th>Total Attendance</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="7" style={{textAlign:'center'}}>Loading...</td></tr>
                  ) : students.length===0 ? (
                    <tr><td colSpan="7" style={{textAlign:'center'}}>No students found for {selectedClass}</td></tr>
                  ) : students.map(s=>(
                    <tr key={s.roll}>
                      <td>{s.roll}</td>
                      <td>{s.name}</td>
                      <td>{s.monthly ?? '-'}</td>
                      <td>{s.half ?? '-'}</td>
                      <td>{s.annual ?? '-'}</td>
                      <td>{s.attendance ?? '-'}</td>
                      <td>{s.percentage ?? '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
