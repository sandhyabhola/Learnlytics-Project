import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  className: { type: String, required: true },
  rollNo: { type: Number, required: true },
  name: { type: String, required: true }
});

export default mongoose.model("Student", studentSchema);
