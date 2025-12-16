import express from "express";
import { saveMarks, getMarksByClass, getMarksByStudent } from "../controllers/markController.js";

const router = express.Router();

router.post("/save", saveMarks);
router.get("/class/:className", getMarksByClass);
router.get("/:className/:rollNo", getMarksByStudent);

export default router;
