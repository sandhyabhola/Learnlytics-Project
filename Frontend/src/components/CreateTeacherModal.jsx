import React, { useState } from "react";
import "./Modal.css";

export default function CreateTeacherModal({ onClose, onSubmit }){
  const [form, setForm] = useState({ fullName:'', email:'', password:'' });
  const change = (e)=> setForm({...form,[e.target.name]: e.target.value});

  const submit = (e)=> {
    e.preventDefault();
    onSubmit && onSubmit(form);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h2>Create Teacher Account</h2>
          <span className="close-btn" onClick={onClose}>×</span>
        </div>

        <form onSubmit={submit}>
          <label>Full Name</label>
          <input name="fullName" value={form.fullName} onChange={change} placeholder="Enter teacher's full name" />

          <label>Gmail ID</label>
          <input type="email" name="email" value={form.email} onChange={change} placeholder="Enter email address" required />

          <label>Password</label>
          <input type="password" name="password" value={form.password} onChange={change} placeholder="Enter password" required />

          <button className="btn primary" type="submit">Create Account</button>
        </form>
      </div>
    </div>
  );
}
