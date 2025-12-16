// function SignUp({ onSuccess, onBack }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [selectedLocation, setSelectedLocation] = useState("");
//   const [selectedSchool, setSelectedSchool] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [errors, setErrors] = useState({});

//   const validateForm = () => {
//     const newErrors = {};
//     if (!email) newErrors.email = "Email is required";
//     if (!password) newErrors.password = "Password is required";
//     if (!confirmPassword) newErrors.confirmPassword = "Please confirm password";
//     if (password !== confirmPassword)
//       newErrors.confirmPassword = "Passwords do not match";
//     if (!selectedLocation) newErrors.location = "Please select a location";
//     if (!selectedSchool) newErrors.school = "Please select a school";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleCreateAccount = async () => {
//     if (!validateForm()) return;

//     setShowModal(true);

//     const payload = {
//       email,
//       password,
//       role: "Administrator",
//       selectedLocation,
//       selectedSchool,
//     };

//     try {
//       const res = await fetch(`${BASE_URL}/api/auth/Signup`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setShowModal(false);
//         alert(data.message || "Signup failed");
//         return;
//       }

//       setTimeout(() => {
//         setShowModal(false);
//         onSuccess(email);
//       }, 1200);
//     } catch (err) {
//       console.error("Signup error:", err);
//       setShowModal(false);
//       alert("Could not reach server.");
//     }
//   };

//   const availableSchools = selectedLocation
//     ? SCHOOLS_BY_LOCATION[selectedLocation]
//     : [];

//   return (
//     <>
//       <main className="form-container">
//         <div className="form-wrapper">
//           <button onClick={onBack} className="back-button">
//             ← Back
//           </button>

//           <div className="form-card admin-form-card">
//             <h1 className="form-title">Admin Sign Up</h1>
//             <p className="form-subtitle">Create your admin account</p>

//             <div className="form-group">
//               <label className="form-label">School Gmail ID</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="form-input"
//                 placeholder="school@gmail.com"
//               />
//               {errors.email && <p className="error-message">{errors.email}</p>}
//             </div>

//             <div className="form-group">
//               <label className="form-label">Password</label>
//               <div className="password-input-container">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="form-input has-toggle"
//                   placeholder="Enter password"
//                 />
//                 <button
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="password-toggle-button"
//                 >
//                   {showPassword ? "🙈" : "👁️"}
//                 </button>
//               </div>
//               {errors.password && (
//                 <p className="error-message">{errors.password}</p>
//               )}
//             </div>

//             <div className="form-group">
//               <label className="form-label">Confirm Password</label>
//               <div className="password-input-container">
//                 <input
//                   type={showConfirmPassword ? "text" : "password"}
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   className="form-input has-toggle"
//                   placeholder="Confirm password"
//                 />
//                 <button
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   className="password-toggle-button"
//                 >
//                   {showConfirmPassword ? "🙈" : "👁️"}
//                 </button>
//               </div>
//               {errors.confirmPassword && (
//                 <p className="error-message">{errors.confirmPassword}</p>
//               )}
//             </div>

//             <div className="form-group">
//               <label className="form-label">Choose Location</label>
//               <select
//                 value={selectedLocation}
//                 onChange={(e) => {
//                   setSelectedLocation(e.target.value);
//                   setSelectedSchool("");
//                 }}
//                 className="form-select"
//               >
//                 <option value="">Select Location</option>
//                 {LOCATIONS.map((loc) => (
//                   <option key={loc} value={loc}>
//                     {loc}
//                   </option>
//                 ))}
//               </select>
//               {errors.location && (
//                 <p className="error-message">{errors.location}</p>
//               )}
//             </div>

//             <div className="form-group-last">
//               <label className="form-label">Choose Schools</label>
//               <select
//                 value={selectedSchool}
//                 onChange={(e) => setSelectedSchool(e.target.value)}
//                 disabled={!selectedLocation}
//                 className="form-select"
//               >
//                 <option value="">Select School</option>
//                 {availableSchools.map((school) => (
//                   <option key={school} value={school}>
//                     {school}
//                   </option>
//                 ))}
//               </select>
//               {errors.school && (
//                 <p className="error-message">{errors.school}</p>
//               )}
//             </div>

//             <button
//               onClick={handleCreateAccount}
//               className="form-submit-button"
//             >
//               Create account
//             </button>

//             {/* LOGIN LINK FIXED */}
//             <div style={{ marginTop: "20px", textAlign: "center" }}>
//               <span
//                 style={{
//                   color: "#3b82f6",
//                   fontWeight: "600",
//                   cursor: "pointer",
//                   fontSize: "0.9rem",
//                 }}
//                 onClick={() => onSuccess(email || "")}
//               >
//                 Already have an account? Sign in
//               </span>
//             </div>
//           </div>
//         </div>
//       </main>

//       {showModal && <SuccessModal message="Account created successfully!" />}
//     </>
//   );
// }
// export default SignUp;