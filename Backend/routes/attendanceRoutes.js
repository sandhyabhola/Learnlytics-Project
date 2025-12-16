import express from "express";
import { saveAttendance, getAttendanceByClassAndDate } from "../controllers/attendanceController.js";

const router = express.Router();

router.post("/save", saveAttendance);
router.get("/by-class", getAttendanceByClassAndDate); // ?className=class1&date=YYYY-MM-DD

export default router;
