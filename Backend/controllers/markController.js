import Mark from "../models/Mark.js";

// Save entire subjects array for student (replace)
export const saveMarks = async (req, res) => {
  try {
    const { className, rollNo, subjects } = req.body;
    if (!className || !rollNo || !Array.isArray(subjects)) return res.status(400).json({ error: "Invalid body" });

    const updated = await Mark.findOneAndUpdate(
      { className, rollNo },
      { subjects },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.json({ success: true, mark: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getMarksByClass = async (req, res) => {
  try {
    const { className } = req.params;
    const marks = await Mark.find({ className });
    res.json(marks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getMarksByStudent = async (req, res) => {
  try {
    const { className, rollNo } = req.params;
    const mark = await Mark.findOne({ className, rollNo });
    res.json(mark || { className, rollNo, subjects: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
