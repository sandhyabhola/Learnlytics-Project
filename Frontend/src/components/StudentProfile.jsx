import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  BarChart,
  ClipboardList,
  Bell,
  MessageSquare,
  CalendarDays,
  LogOut,
} from "lucide-react";
import styles from "./StudentProfile.module.css";

const StudentProfile = () => {
  const navigate = useNavigate();
  const [user] = useState({
    fullName: "Student Name",
    email: "student@email.com",
  });

  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/login");
  };

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    regNo: "",
    department: "",
    classYear: "",
    email: "",
    contactNo: "",
    address: "",
  });

  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleEdit = () => setIsEditing(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert("Profile Saved Successfully!");
  };

  return (
    <div className={styles.studentDashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.profileSection}>
          <div className={styles.profilePic}>👩‍🎓</div>
          <h3>{user?.fullName || "Student Name"}</h3>
          <p>{user?.email}</p>
        </div>

        <nav className={styles.sidebarMenu}>
          <button onClick={() => navigate("/student-profile")}>
            <User size={18} /> Profile
          </button>
          <button onClick={() => navigate("/course-schedule")}>
            <CalendarDays size={18} /> Course Schedule
          </button>
          <button onClick={() => navigate("/academic-performance")}>
            <BarChart size={18} /> Academic Performance
          </button>
          <button onClick={() => navigate("/attendance-dashboard")}>
            <ClipboardList size={18} /> Attendance
          </button>
          <button onClick={() => navigate("/announcement-dashboard")}>
            <Bell size={18} /> Announcements
          </button>
          <button onClick={() => navigate("/study-material")}>
            <MessageSquare size={18} /> Study Material
          </button>
          <button onClick={() => navigate("/feedback")}>
            <MessageSquare size={18} /> Feedback
          </button>
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Profile Content */}
      <div className={styles.profileContainer}>
        <div className={styles.profileCard}>
          <h2 className={styles.profileTitle}>Student Profile Dashboard</h2>

          <form onSubmit={handleSubmit} className={styles.profileForm}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Reg No</label>
                <input
                  type="text"
                  name="regNo"
                  value={formData.regNo}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Class / Year</label>
                <input
                  type="text"
                  name="classYear"
                  value={formData.classYear}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Contact No</label>
                <input
                  type="text"
                  name="contactNo"
                  value={formData.contactNo}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />
              </div>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                disabled={!isEditing}
                required
              ></textarea>
            </div>

            <div className={styles.buttonGroup}>
              <button
                type="button"
                onClick={handleEdit}
                className={styles.editBtn}
              >
                Edit Profile
              </button>
              <button type="submit" className={styles.saveBtn}>
                Save Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
