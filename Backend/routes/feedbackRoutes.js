import express from "express";
import { addFeedback } from "../controllers/feedbackController.js";

const router = express.Router();

router.post("/add", addFeedback);

router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch feedbacks" });
  }
});


export default router;
