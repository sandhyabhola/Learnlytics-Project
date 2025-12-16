// import Notice from "../models/Notice.js";

// export const getNotices = async (req, res) => {
//   const notices = await Notice.find({});
//   res.json(notices);
// };


import Notice from "../models/Notice.js";

// Get all notices (For Teacher Dashboard)
export const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new notice (For Admin Dashboard)
export const createNotice = async (req, res) => {
  const { type, content, uploadedBy } = req.body;
  
  if (!content || !type) {
    return res.status(400).json({ message: "Type and Content are required" });
  }

  try {
    const newNotice = new Notice({ 
      type, 
      content, 
      uploadedBy: uploadedBy || "Admin" 
    });
    await newNotice.save();
    res.status(201).json(newNotice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
