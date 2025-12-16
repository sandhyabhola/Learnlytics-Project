 import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import "./ParentFeedback.css";

const ParentFeedback = () => {
  const [feedback, setFeedback] = useState({
    teaching: 0,
    communication: 0,
    fees: 0,
    facilities: 0,
    comments: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleRating = (category, rating) => {
    setFeedback((prev) => ({ ...prev, [category]: rating }));
  };

  const handleChange = (e) => {
    setFeedback({ ...feedback, comments: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Feedback Submitted:", feedback);
  };

  return (
    <motion.div
      className="feedback-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="feedback-title">Parent Feedback Form</h2>

      {!submitted ? (
        <motion.form
          className="feedback-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {["teaching", "communication", "fees", "facilities"].map((category) => (
            <div key={category} className="feedback-section">
              <label>
                {category.charAt(0).toUpperCase() + category.slice(1)}:
              </label>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    size={28}
                    color={
                      star <= feedback[category] ? "#ffc107" : "#e4e5e9"
                    }
                    onClick={() => handleRating(category, star)}
                    className="star"
                  />
                ))}
              </div>
            </div>
          ))}

          <div className="feedback-section">
            <label>Additional Comments:</label>
            <textarea
              rows="4"
              placeholder="Enter your feedback..."
              value={feedback.comments}
              onChange={handleChange}
            />
          </div>

          <motion.button
            type="submit"
            className="submit-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Submit Feedback
          </motion.button>
        </motion.form>
      ) : (
        <motion.div
          className="thank-you"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h3>Thank you for your feedback! 💙</h3>
          <p>Your valuable insights help us improve.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ParentFeedback;
