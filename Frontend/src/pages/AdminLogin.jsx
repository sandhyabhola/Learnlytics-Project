import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./shared.css";

const ADMIN = { email: "admin@school.com", password: "admin123" };

export default function AdminLogin(){
  const [form,setForm] = useState({email:'',password:''});
  const nav = useNavigate();

  function change(e){ setForm({...form,[e.target.name]: e.target.value}); }
  function submit(e){
    e.preventDefault();
    if(form.email===ADMIN.email && form.password===ADMIN.password){
      nav("/admin-dashboard");
    } else alert("Invalid admin credentials. Use admin@school.com / admin123");
  }

  return (
    <div className="page-wrap">
      <div className="container">
        <form className="card form-card" onSubmit={submit}>
          <h2>Admin Login</h2>
          <label>Email</label>
          <input className="input" name="email" value={form.email} onChange={change} />
          <label>Password</label>
          <input className="input" name="password" value={form.password} onChange={change} type="password" />
          <button className="btn primary" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
