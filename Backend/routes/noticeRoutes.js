// import express from "express";
// import { getNotices } from "../controllers/noticeController.js";

// const router = express.Router();

// router.get("/", getNotices);

// export default router;


import express from "express";
import Notice from "../models/Notice.js";

const router = express.Router();

// ADD NEW NOTICE
router.post("/add", async (req, res) => {
  try {
    const { type, content } = req.body;

    const notice = new Notice({ type, content });
    await notice.save();

    res.json({ success: true, notice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Failed to add notice" });
  }
});

// GET ALL NOTICES
router.get("/", async (req, res) => {
  try {
    const notices = await Notice.find().sort({ date: -1 });
    res.json(notices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Failed to load notices" });
  }
});

export default router;

