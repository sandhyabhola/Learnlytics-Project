import React, { useState } from "react";
import styles from "./AnnouncementDashboard.module.css"; // ✅ Scoped CSS

const AnnouncementDashboard = () => {
  const [filter, setFilter] = useState("All");

  const announcements = [
    {
      id: 1,
      title: "Mid-Term Exam Schedule Released",
      date: "2025-11-10",
      category: "Exam",
      details: "Mid-term exams will begin from November 20. Check timetable below.",
    },
    {
      id: 2,
      title: "Annual Tech Fest 2025",
      date: "2025-12-05",
      category: "Event",
      details: "Join us for the annual tech fest! Registration closes on Dec 1.",
    },
    {
      id: 3,
      title: "Holiday Notice - Diwali",
      date: "2025-11-04",
      category: "Holiday",
      details: "The college will remain closed from Nov 5–8 for Diwali celebrations.",
    },
    {
      id: 4,
      title: "Assignment Submission Reminder",
      date: "2025-11-15",
      category: "General",
      details: "Submit your project reports by Nov 20 to avoid penalties.",
    },
  ];

  const filtered =
    filter === "All"
      ? announcements
      : announcements.filter((a) => a.category === filter);

  return (
    <div className={styles.announcementWrapper}>
      <h1 className={styles.dashboardTitle}>📢 Student Announcement Dashboard</h1>

      <div className={styles.filterBar}>
        {["All", "Exam", "Event", "Holiday", "General"].map((cat) => (
          <button
            key={cat}
            className={`${styles.filterBtn} ${filter === cat ? styles.active : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.announcementGrid}>
        {filtered.map((a) => (
          <div key={a.id} className={styles.announcementCard}>
            <div className={styles.announcementDate}>
              {new Date(a.date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
              })}
            </div>
            <h3>{a.title}</h3>
            <p>{a.details}</p>
            <div className={styles.announcementActions}>
              <a href="#" className={styles.downloadBtn}>
                📄 View Notice
              </a>
              <button className={styles.remindBtn}>⏰ Remind Me</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementDashboard;
