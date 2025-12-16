import express from "express";
import { addOrUpdateStudent, getStudentsByClass } from "../controllers/studentController.js";

const router = express.Router();

router.post("/add", addOrUpdateStudent);
router.get("/:className", getStudentsByClass);

export default router;
