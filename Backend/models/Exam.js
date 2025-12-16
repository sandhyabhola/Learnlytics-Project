import mongoose from "mongoose";

const examSchema = new mongoose.Schema({
  className: { type: String, required: true },
  rollNo: { type: Number, required: true },
  monthlyTest: { type: String, default: null },
  halfYearly: { type: String, default: null },
  annual: { type: String, default: null }
}, { timestamps: true });

examSchema.index({ className: 1, rollNo: 1 }, { unique: true });

export default mongoose.model("Exam", examSchema);
