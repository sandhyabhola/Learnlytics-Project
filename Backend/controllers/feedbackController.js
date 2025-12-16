import Feedback from "../models/Feedback.js";

export const addFeedback = async (req, res) => {
  const { name, rollNo, message } = req.body;

  const feedback = await Feedback.create({
    name,
    rollNo,
    message,
    date: new Date().toLocaleDateString()
  });

  res.json(feedback);
};
