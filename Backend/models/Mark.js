import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  subject: String,
  mark30: { type: Number, default: null },
  answersheet: { type: String, default: null } // filename in uploads
});

const markSchema = new mongoose.Schema({
  className: { type: String, required: true },
  rollNo: { type: Number, required: true },
  subjects: [subjectSchema]
}, { timestamps: true });

markSchema.index({ className: 1, rollNo: 1 }, { unique: true });

export default mongoose.model("Mark", markSchema);
