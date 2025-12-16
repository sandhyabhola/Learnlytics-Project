import Attendance from "../models/Attendance.js";

// Save attendance array for a class for today's date (or provided date)
export const saveAttendance = async (req, res) => {
  try {
    const { className, attendance, date } = req.body;
    if (!className || !Array.isArray(attendance)) return res.status(400).json({ error: "Invalid body" });

    const effectiveDate = date || new Date().toISOString().split("T")[0];

    // Remove existing attendance for that class & date then insert new => simple approach
    await Attendance.deleteMany({ className, date: effectiveDate });

    const docs = attendance.map(a => ({
      className,
      rollNo: a.rollNo,
      present: !!a.present,
      date: effectiveDate
    }));

    if (docs.length) await Attendance.insertMany(docs);

    res.json({ success: true, message: "Attendance saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getAttendanceByClassAndDate = async (req, res) => {
  try {
    const { className, date } = req.query;
    const d = date || new Date().toISOString().split("T")[0];
    const records = await Attendance.find({ className, date: d });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getAttendanceByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const records = await Attendance.find({ rollNo: studentId });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
