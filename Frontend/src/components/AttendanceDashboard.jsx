import React from "react";
import styles from "./AttendanceDashboard.module.css";

const AttendanceDashboard = () => {
  return (
    <div className={styles.attendanceDashboard}>
      <div className={styles.studentProfile}>
        <div className={styles.avatar}></div>
        <h2>Student Attendance Dashboard</h2>
        <p>
          <strong>Name:</strong> Samikhya Rout
        </p>
        <p>
          <strong>Class:</strong> 3rd Year CSE
        </p>
        <p>
          <strong>Roll No:</strong> 220210
        </p>
      </div>

      <div className={styles.attendanceSection}>
        <div className={styles.calendar}>
          <h3>May</h3>
          <div className={styles.days}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
              <span key={d} className={styles.dayTitle}>
                {d}
              </span>
            ))}
            {Array.from({ length: 31 }, (_, i) => (
              <span
                key={i}
                className={`${styles.day} ${
                  [1, 2, 8, 15, 22].includes(i + 1)
                    ? styles.absent
                    : [3, 4, 5, 6, 7, 9, 10, 11].includes(i + 1)
                    ? styles.present
                    : ""
                }`}
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.summary}>
          <div className={`${styles.summaryBox} ${styles.presentBox}`}>
            <h4>Present</h4>
            <p>22 Days</p>
          </div>
          <div className={`${styles.summaryBox} ${styles.absentBox}`}>
            <h4>Absent</h4>
            <p>4 Days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceDashboard;
