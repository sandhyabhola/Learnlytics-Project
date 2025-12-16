// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import bodyParser from "body-parser";

// import studentRoutes from "./routes/studentRoutes.js";
// import authRoutes from "./routes/authRoutes.js";

// import attendanceRoutes from "./routes/attendanceRoutes.js";
// import examRoutes from "./routes/examRoutes.js";
// import markRoutes from "./routes/markRoutes.js";
// import noticeRoutes from "./routes/noticeRoutes.js";
// import feedbackRoutes from "./routes/feedbackRoutes.js";

// import connectDB from "./config/db.js";

// dotenv.config();

// // ✅ FIX: app must be created BEFORE using app.use()
// const app = express();

// // DB CONNECT
// connectDB();

// // MIDDLEWARES
// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.json());

// // STATIC FILES
// app.use("/uploads", express.static("uploads"));

// // ROUTES (your original routes — unchanged)
// app.use("/api/auth", authRoutes);
// app.use("/api/students", studentRoutes);
// app.use("/api/attendance", attendanceRoutes);
// app.use("/api/exams", examRoutes);
// app.use("/api/marks", markRoutes);
// app.use("/api/notices", noticeRoutes);
// app.use("/api/feedback", feedbackRoutes);

// // MONGOOSE CONNECT (you already connected via connectDB, 
// // but keeping your code EXACT — NOT removing anything)
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Error:", err));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

// 🔹 Import Routes
import studentRoutes from "./routes/studentRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import markRoutes from "./routes/markRoutes.js";
import noticeRoutes from "./routes/noticeRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";

// 🔹 DB Connection File
import connectDB from "./config/db.js";

// 🔹 Load Environment Variables
dotenv.config();

// ⭐ Create Server App FIRST
const app = express();

// 🔹 Connect to MongoDB
connectDB();

// 🔹 Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// 🔹 Serve Uploaded Files
app.use("/uploads", express.static("uploads"));

// 🔹 Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/marks", markRoutes);
app.use("/api/notices", noticeRoutes);
app.use("/api/feedback", feedbackRoutes);

// ⚠️ Optional: Keep your original mongoose connect (no conflict)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/school_db")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// 🔹 Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
