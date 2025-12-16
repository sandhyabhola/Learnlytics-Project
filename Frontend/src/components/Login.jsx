"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ FIXED: React Router navigation
import "./Login.css";
const BASE_URL = "http://localhost:5000"; // Adjust as per your backend server
// ===== DATA CONSTANTS =====
const LOCATIONS = ["Bhubaneswar", "Patia", "Khordha", "Puri"];

const SCHOOLS_BY_LOCATION = {
  Bhubaneswar: [
    "Delhi Public School Bhubaneswar",
    "The Apeejay School",
    "St. Kabir Public School",
    "Kiit School",
    "Lok Nayak Jai Prakash School",
  ],
  Patia: [
    "Patia Public School",
    "Odisha Valley International School",
    "Bhubaneswar Public School Patia",
    "Modern Indian School Patia",
    "Global Schools Patia",
  ],
  Khordha: [
    "Khordha District School",
    "Sri Aurobindo International School Khordha",
    "Vidya Niketan Khordha",
    "Adarsha Public School Khordha",
    "Shanti Niketan School Khordha",
  ],
  Puri: [
    "Puri Public School",
    "Jagannath International School",
    "Puri Valley School",
    "Sri Mandir Educational Institute",
    "Coastal Public School Puri",
  ],
};

// ===== SUCCESS MODAL COMPONENT =====
function SuccessModal({ message }) {
  return (
    <div className="success-modal-overlay">
      <div className="success-modal-content">
        <div className="success-modal-icon">✓</div>
        <h2 className="success-modal-title">Success!</h2>
        <p className="success-modal-message">{message}</p>
      </div>
    </div>
  );
}

// ===== ADMIN SIGNUP COMPONENT =====
function AdminSignUp({ onSuccess, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    if (!confirmPassword) newErrors.confirmPassword = "Please confirm password";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!selectedLocation) newErrors.location = "Please select a location";
    if (!selectedSchool) newErrors.school = "Please select a school";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleCreateAccount = async () => {
  if (!validateForm()) return;

  setShowModal(true);

  // Prepare payload
  const payload = {
    // optional if not on signup form; backend requires fullName? adjust if needed
    email,
    password,
    role: "Administrator",
    // you can also send selectedLocation / selectedSchool if backend expects
    selectedLocation,
    selectedSchool,
  };

  try {
    // Note: your backend route uses "/Signup" (capital S) in the code you shared.
    // Use that exact path or change backend to lowercase '/signup' and then change this.
    const res = await fetch(`${BASE_URL}/api/auth/Signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      // show server error message
      setShowModal(false);
      alert(data.message || "Signup failed");
      return;
    }

    // success UI (keeps your success modal behaviour)
    setTimeout(() => {
      setShowModal(false);
      onSuccess(email);
    }, 1200);
  } catch (err) {
    console.error("Signup error:", err);
    setShowModal(false);
    alert("Could not reach server. Check backend is running.");
  }
};


  const availableSchools = selectedLocation
    ? SCHOOLS_BY_LOCATION[selectedLocation]
    : [];

  return (
    <>
      <main className="form-container">
        <div className="form-wrapper">
          <button onClick={onBack} className="back-button">
            ← Back
          </button>

          <div className="form-card admin-form-card">
            <h1 className="form-title">Admin Sign Up</h1>
            <p className="form-subtitle">Create your admin account</p>

            {/* Email Input */}
            <div className="form-group">
              <label className="form-label">School Gmail ID</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="school@gmail.com"
              />
              {errors.email && <p className="error-message">{errors.email}</p>}
            </div>

            {/* Password Input */}
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input has-toggle"
                  placeholder="Enter password"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle-button"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.password && (
                <p className="error-message">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Input */}
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="password-input-container">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-input has-toggle"
                  placeholder="Confirm password"
                />
                <button
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="password-toggle-button"
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="error-message">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Location Selector */}
            <div className="form-group">
              <label className="form-label">Choose Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  setSelectedSchool("");
                }}
                className="form-select"
              >
                <option value="">Select Location</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              {errors.location && (
                <p className="error-message">{errors.location}</p>
              )}
            </div>

            {/* School Selector */}
            <div className="form-group-last">
              <label className="form-label">Choose Schools</label>
              <select
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                disabled={!selectedLocation}
                className="form-select"
              >
                <option value="">Select School</option>
                {availableSchools.map((school) => (
                  <option key={school} value={school}>
                    {school}
                  </option>
                ))}
              </select>
              {errors.school && (
                <p className="error-message">{errors.school}</p>
              )}
            </div>

           <button
  onClick={handleCreateAccount}
  className="form-submit-button"
>
  Create Account
</button>

{/* LOGIN LINK FIXED */}
<div className="already-account" style={{ marginTop: "20px", textAlign: "center" }}>
  <span
    className="login-link"
    onClick={() => onSuccess(email || "")}
    style={{ cursor: "pointer" }}
  >
    Already have an account? Sign in
  </span>
</div>

          </div>
        </div>
      </main>

      {showModal && <SuccessModal message="Account created successfully!" />}
    </>
  );
}

// ===== ADMIN LOGIN COMPONENT =====
function AdminLogin({ prefilledEmail, onBack }) {
  const navigate = useNavigate(); // ✅ FIXED
  const [email, setEmail] = useState(prefilledEmail);
  const [password, setPassword] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    if (!selectedLocation) newErrors.location = "Please select a location";
    if (!selectedSchool) newErrors.school = "Please select a school";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
  if (!validateForm()) return;
  setIsLoading(true);

  try {
    // backend expects loginId & password for login route you shared
    const payload = {
      loginId: email, // backend checks email or userId so send as loginId
      password,
    };

    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Login failed");
      setIsLoading(false);
      return;
    }

    // data.user contains name/role/email per your backend's success response
    localStorage.setItem("user", JSON.stringify(data.user || { email, role: "Administrator" }));
    alert("Logged in successfully!");
    navigate("/admin-dashboard");
  } catch (err) {
    console.error("Admin login error:", err);
    alert("Server error or cannot reach backend.");
  } finally {
    setIsLoading(false);
  }
};


  const availableSchools = selectedLocation
    ? SCHOOLS_BY_LOCATION[selectedLocation]
    : [];

  return (
    <main className="form-container">
      <div className="form-wrapper">
        <button onClick={onBack} className="back-button">
          ← Back
        </button>

        <div className="form-card admin-form-card">
          <h1 className="form-title">Admin Login</h1>
          <p className="form-subtitle">Sign in to your account</p>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Gmail Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="school@gmail.com"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input has-toggle"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle-button"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label">Choose Location</label>
            <select
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                setSelectedSchool("");
              }}
              className="form-select"
            >
              <option value="">Select Location</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* School */}
          <div className="form-group-last">
            <label className="form-label">Choose School</label>
            <select
              value={selectedSchool}
              onChange={(e) => setSelectedSchool(e.target.value)}
              className="form-select"
            >
              <option value="">Select School</option>
              {availableSchools.map((school) => (
                <option key={school} value={school}>
                  {school}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleLogin} className="form-submit-button">
            {isLoading ? "Logging in..." : "Log in"}
          </button>
        </div>
      </div>
    </main>
  );
}

// ===== PARENT LOGIN COMPONENT =====
function ParentLogin({ onBack }) {
  const navigate = useNavigate(); // ✅ FIXED
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();
  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }
  setIsLoading(true);

  try {
    const payload = { loginId: email, password };

    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Login failed");
      setIsLoading(false);
      return;
    }

    const userObj = data.user || { email, role: "Parent" };
    localStorage.setItem("user", JSON.stringify(userObj));
    alert("Parent logged in successfully!");
    navigate("/parent-dashboard");
  } catch (err) {
    console.error("Parent login error:", err);
    alert("Server error.");
  } finally {
    setIsLoading(false);
  }
};


  return (
    <main className="form-container">
      <div className="form-wrapper">
        <button onClick={onBack} className="back-button">
          ← Back
        </button>

        <div className="parent-form-card">
          <div className="role-card-emoji">👨‍👩‍👧</div>
          <h1 className="form-title">Parent Login</h1>
          <p className="form-subtitle">Access your child's academic progress</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Gmail Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group-last">
              <label className="form-label">Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input has-toggle"
                  placeholder="Enter your password"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle-button"
                  type="button"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="form-submit-button"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

// ===== TEACHER LOGIN COMPONENT =====
function TeacherLogin({ onBack }) {
  const navigate = useNavigate(); // ✅ FIXED
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();
  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }
  setIsLoading(true);

  try {
    const payload = { loginId: email, password };

    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Login failed");
      setIsLoading(false);
      return;
    }

    const userObj = data.user || { email, role: "Teacher" };
    localStorage.setItem("user", JSON.stringify(userObj));
    alert("Teacher logged in successfully!");
    navigate("/teacher-dashboard");
  } catch (err) {
    console.error("Teacher login error:", err);
    alert("Server error.");
  } finally {
    setIsLoading(false);
  }
};


  return (
    <main className="form-container">
      <div className="form-wrapper">
        <button onClick={onBack} className="back-button">
          ← Back
        </button>

        <div className="teacher-form-card">
          <div className="role-card-emoji">👨‍🏫</div>
          <h1 className="form-title">Teacher Login</h1>
          <p className="form-subtitle">Manage your classes</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Gmail Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group-last">
              <label className="form-label">Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input has-toggle"
                  placeholder="Enter your password"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle-button"
                  type="button"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="form-submit-button"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

// ===== MAIN HOME COMPONENT =====
export default function Home() {
  const [currentView, setCurrentView] = useState("roles");
  const [adminEmail, setAdminEmail] = useState("");

  const handleAdminGetStarted = () => setCurrentView("admin-signup");
  const handleParentGetStarted = () => setCurrentView("parent-login");
  const handleTeacherGetStarted = () => setCurrentView("teacher-login");

  const handleSignUpSuccess = (email) => {
    setAdminEmail(email);
    setCurrentView("admin-login");
  };

  const handleBackToRoles = () => setCurrentView("roles");

  if (currentView === "admin-signup") {
    return (
      <AdminSignUp onSuccess={handleSignUpSuccess} onBack={handleBackToRoles} />
    );
  }

  if (currentView === "admin-login") {
    return (
      <AdminLogin prefilledEmail={adminEmail} onBack={handleBackToRoles} />
    );
  }

  if (currentView === "parent-login") {
    return <ParentLogin onBack={handleBackToRoles} />;
  }

  if (currentView === "teacher-login") {
    return <TeacherLogin onBack={handleBackToRoles} />;
  }

  return (
    <main className="role-cards-container">
      <div className="role-cards-wrapper">
        <div className="role-cards-header">
          <h1>Choose Your Role</h1>
          <p>Select your role to get started</p>
        </div>

        <div className="role-cards-grid">
          {/* Admin */}
          <div
            className="role-card role-card-admin"
            onClick={handleAdminGetStarted}
          >
            <div className="role-card-content">
              <div className="role-card-emoji">👨‍💼</div>
              <h2 className="role-card-title">For Admin</h2>
              <p className="role-card-description">
                Manage users, settings, and monitor activities
              </p>
              <button className="role-card-button">Get started →</button>
            </div>
          </div>

          {/* Parent */}
          <div
            className="role-card role-card-parent"
            onClick={handleParentGetStarted}
          >
            <div className="role-card-content">
              <div className="role-card-emoji">👨‍👩‍👧</div>
              <h2 className="role-card-title">For Parents</h2>
              <p className="role-card-description">
                Track your child's progress and updates
              </p>
              <button className="role-card-button">Get started →</button>
            </div>
          </div>

          {/* Teacher */}
          <div
            className="role-card role-card-teacher"
            onClick={handleTeacherGetStarted}
          >
            <div className="role-card-content">
              <div className="role-card-emoji">👨‍🏫</div>
              <h2 className="role-card-title">For Teacher</h2>
              <p className="role-card-description">
                Manage your classes and student progress
              </p>
              <button className="role-card-button">Get started →</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
