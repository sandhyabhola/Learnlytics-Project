import Exam from "../models/Exam.js";

// Using multer in routes - req.file and req.body should exist
export const uploadExamFile = async (req, res) => {
  try {
    const { className, rollNo, examType } = req.body;
    if (!req.file) return res.status(400).json({ error: "No file" });

    const filename = req.file.filename; // multer stores filename
    const q = { className, rollNo };

    let exam = await Exam.findOne(q);
    if (!exam) exam = new Exam(q);

    exam[examType] = filename;
    await exam.save();

    res.json({ success: true, file: filename });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
