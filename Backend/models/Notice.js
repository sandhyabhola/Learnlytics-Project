// import mongoose from "mongoose";

// const noticeSchema = new mongoose.Schema({
//   title: String,
//   content: String,
//   date: String,
//   uploadedBy: String
// }, { timestamps: true });

// export default mongoose.model("Notice", noticeSchema);


import mongoose from "mongoose";

const NoticeSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["exams", "holidays"],
    required: true
  },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Notice", NoticeSchema);

