import React, { useState, useEffect } from "react";
import { FaBell, FaTimes, FaCheckCircle } from "react-icons/fa";
import axios from "axios";
import "./ParentNotificationDashboard.css";

const ParentNotificationDashboard = () => {
  const [notifications, setNotifications] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const parentId = localStorage.getItem("parentId"); // Assume you save parentId on login

  // Fetch notifications from backend
  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/notifications/parent/${parentId}`);
      setNotifications(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();

    // Optional: auto-refresh every 20 seconds for real-time updates
    const interval = setInterval(fetchNotifications, 20000);
    return () => clearInterval(interval);
  }, []);

  const openNotification = (note) => setSelected(note);
  const closeNotification = () => setSelected(null);

  const markAsRead = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/notifications/${id}/read`);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
      setSelected(null);
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  if (loading) return <div className="loading">Loading notifications...</div>;

  return (
    <div className="notification-fullpage">
      <header className="notification-header">
        <FaBell className="bell-icon" />
        <h1>Parent Notifications</h1>
      </header>

      <section className="notification-body">
        {notifications.length > 0 ? (
          notifications.map((note) => (
            <div
              key={note._id}
              className={`notification-card ${note.type}`}
              onClick={() => openNotification(note)}
            >
              <div className="note-title">{note.title}</div>
              <div className="note-time">{new Date(note.date).toLocaleString()}</div>
            </div>
          ))
        ) : (
          <p className="empty">🎉 No new notifications</p>
        )}
      </section>

      {selected && (
        <div className="notification-overlay">
          <div className="overlay-content">
            <button className="close-btn" onClick={closeNotification}>
              <FaTimes />
            </button>
            <h2>{selected.title}</h2>
            <p>{selected.message}</p>
            <span className="overlay-time">
              {new Date(selected.date).toLocaleString()}
            </span>
            <div className="overlay-actions">
              <button className="read-btn" onClick={() => markAsRead(selected._id)}>
                <FaCheckCircle /> Mark as Read
              </button>
              <button className="cancel-btn" onClick={closeNotification}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentNotificationDashboard;
