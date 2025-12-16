import React, { useEffect, useState } from "react";
import { getStudentsByClass } from "../utils/mockApi";
import { useNavigate } from "react-router-dom";
import "./AdminPortal.css";

export default function ParentDashboard(){
  const nav = useNavigate();
  const [user, setUser] = useState(null);
  const [className, setClassName] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=> {
    const logged = JSON.parse(sessionStorage.getItem("loggedInUser") || "null");
    if(!logged){ nav("/login"); return; }
    setUser(logged);
    // optionally: if admin stored child class in user.className -> use it
    if(logged.className) setClassName(logged.className);
  }, [nav]);

  useEffect(()=> {
    if(!className) return;
    setLoading(true);
    getStudentsByClass(className).then(data=>{
      setStudents(data);
      setLoading(false);
    }).catch(()=> { setStudents([]); setLoading(false); });
  }, [className]);

  if(!user) return null;

  return (
    <div className="admin-portal-wrap">
      <aside className="sidebar">
        <div className="brand">Parent Portal</div>
        <nav className="nav">
          <button className="nav-item active">Student Details</button>
        </nav>
      </aside>

      <main className="portal-main">
        <header className="portal-header">
          <div>
            <h1>Welcome, <span className="accent">{user.name || user.email}</span></h1>
            <p className="muted">View your child's performance</p>
          </div>

          <div className="class-select">
            <label>Class:</label>
            <select value={className} onChange={(e)=> setClassName(e.target.value)}>
              <option value="">Select...</option>
              {Array.from({length:10}).map((_,i)=> <option key={i} value={`Class-${i+1}`}>Class {i+1}</option>)}
            </select>
          </div>
        </header>

        <section className="content-card">
          <h2>Student Details</h2>
          {!className && <p className="muted">Select the class to view details</p>}
          {className && (
            <div className="table-wrap">
              <table className="students-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Monthly Test</th>
                    <th>Half-Yearly</th>
                    <th>Annual</th>
                    <th>Attendance</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (<tr><td colSpan="7">Loading...</td></tr>) : students.map(s=>(
                    <tr key={s.roll}>
                      <td>{s.roll}</td>
                      <td>{s.name}</td>
                      <td>{s.monthly}</td>
                      <td>{s.half}</td>
                      <td>{s.annual}</td>
                      <td>{s.attendance}</td>
                      <td>{s.percentage}%</td>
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
