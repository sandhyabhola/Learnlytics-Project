import Student from "../models/student.js";

// SAVE / UPDATE STUDENT
export const addOrUpdateStudent = async (req, res) => {
  try {
    const { className, rollNo, name } = req.body;

    if (!className || !rollNo || !name) {
      return res.status(400).json({ success: false, msg: "Missing data" });
    }

    const student = await Student.findOneAndUpdate(
      { className, rollNo },
      { name },
      { new: true, upsert: true } // creates new if not exists
    );

    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ success: false, msg: "Server error", err });
  }
};

// GET STUDENTS BY CLASS
export const getStudentsByClass = async (req, res) => {
  try {
    const { className } = req.params;
    const students = await Student.find({ className });

    res.json(students);
  } catch (err) {
    res.status(500).json({ success: false, msg: "Server error", err });
  }
};
