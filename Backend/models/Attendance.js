import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  className: { type: String, required: true },
  rollNo: { type: Number, required: true },
  present: { type: Boolean, default: false },
  date: { type: String, required: true }
});

export default mongoose.model("Attendance", attendanceSchema);
