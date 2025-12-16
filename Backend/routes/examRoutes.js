import express from "express";
import multer from "multer";
import { uploadExamFile } from "../controllers/examController.js";

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/exam-files"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});
const upload = multer({ storage });

router.post("/upload", upload.single("file"), uploadExamFile);

export default router;
