import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findUserById } from "../utils/mockApi";
import "./shared.css";

export default function LoginPage(){
  const [role,setRole] = useState("");
  const [userId,setUserId] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const user = await findUserById(userId);
    if(!user) return alert("No user with this ID");
    if(user.role !== role) return alert("Role does not match");
    if(user.password !== password) return alert("Wrong password");
    sessionStorage.setItem("loggedInUser", JSON.stringify(user));
    if(user.role === 'parent') nav("/parent-dashboard");
    else nav("/");
  };

  return (
    <div className="page-wrap">
      <div className="container">
        <form className="card form-card" onSubmit={submit}>
          <h2>Login</h2>
          <label>Role</label>
          <select className="input" value={role} onChange={(e)=> setRole(e.target.value)} required>
            <option value="">Choose role</option>
            <option value="parent">Parent</option>
            <option value="teacher">Teacher</option>
            <option value="tuition">Tuition</option>
          </select>

          <label>Unique ID</label>
          <input className="input" value={userId} onChange={(e)=> setUserId(e.target.value)} placeholder="e.g. PRT-1234" required />

          <label>Password</label>
          <input type="password" className="input" value={password} onChange={(e)=> setPassword(e.target.value)} required />

          <button className="btn primary" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
