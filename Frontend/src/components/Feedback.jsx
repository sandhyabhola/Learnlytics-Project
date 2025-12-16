import React, { useState } from "react";
import "./Feedback.css";

const Feedback = () => {
  const [feedback, setFeedback] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback submitted:", { feedback, comment });
    setFeedback("");
    setComment("");
  };

  return (
    <div className="feedback-container">
      <h2 className="feedback-title">Feedback for Student</h2>

      <form className="feedback-form" onSubmit={handleSubmit}>
        <label htmlFor="feedback" className="feedback-label">
          Feedback
        </label>
        <textarea
          id="feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Write your feedback here..."
          className="feedback-textarea"
        />

        <label htmlFor="comment" className="feedback-label">
          Comments
        </label>
        <input
          id="comment"
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Additional comments..."
          className="feedback-input"
        />
      </form>
    </div>
  );
};

export default Feedback;
