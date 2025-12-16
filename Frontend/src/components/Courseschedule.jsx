import React from "react";
import styles from "./CourseSchedule.module.css";

const timetable = [
  "9:45 - 10:40",
  "10:45 - 11:40",
  "11:45 - 12:40",
  "12:40 - 1:30 (Lunch Break)",
  "1:30 - 2:25",
  "2:30 - 3:25",
  "3:30 - 4:25",
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const subjects = [
  { name: "Mathematics", teacher: "Mr. Sharma" },
  { name: "Physics", teacher: "Ms. Ritu" },
  { name: "Chemistry", teacher: "Dr. Patel" },
  { name: "English", teacher: "Mr. Verma" },
  { name: "Computer", teacher: "Mrs. Meena" },
];

export default function CourseScheduleDashboard() {
  return (
    <div className={styles.dashboardContainer}>
      <h2 className={styles.dashboardTitle}>📚 Student Course Schedule Dashboard</h2>

      <div className={styles.dashboardContent}>
        {/* Schedule Table */}
        <table className={styles.scheduleTable}>
          <thead>
            <tr>
              <th>Time</th>
              {days.map((day, index) => (
                <th key={index}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timetable.map((time, rowIndex) => (
              <tr key={rowIndex}>
                <td className={styles.timeCell}>{time}</td>
                {time.includes("Lunch") ? (
                  <td className={styles.lunchCell} colSpan={6}>
                    🍴 Lunch Break
                  </td>
                ) : (
                  days.map((_, colIndex) => {
                    const subject = subjects[(rowIndex + colIndex) % subjects.length];
                    return (
                      <td key={colIndex}>
                        <div className={styles.subjectName}>{subject.name}</div>
                        <div className={styles.teacherName}>{subject.teacher}</div>
                      </td>
                    );
                  })
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Subject-Teacher Box */}
        <div className={styles.subjectBox}>
          <h3>Subject - Teacher Assignment</h3>
          <ul>
            {subjects.map((sub, index) => (
              <li key={index}>
                <strong>{sub.name}</strong> → {sub.teacher}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
