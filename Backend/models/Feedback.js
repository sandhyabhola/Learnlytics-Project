import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  name: String,
  rollNo: Number,
  message: String,
  date: String
}, { timestamps: true });

export default mongoose.model("Feedback", feedbackSchema);
