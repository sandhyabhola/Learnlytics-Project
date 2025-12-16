import bcrypt from "bcryptjs";
import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Signup (Admin creates their own account)
router.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password, role, selectedLocation, selectedSchool } = req.body;

    if (!email || !password || !role || !selectedLocation || !selectedSchool)
      return res.status(400).json({ message: "All fields are required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const userId = "USR" + Date.now();

    const newUser = new User({
      fullName: fullName || "Administrator",
      email,
      password: hashedPassword,
      role,
      userId,
      selectedLocation,
      selectedSchool,
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin creates users (Teacher, Parent, Tuition Teacher)
router.post("/create-user", async (req, res) => {
  try {
    const { email, password, role, parentName, studentRegNo } = req.body;

    if (!email || !password || !role)
      return res.status(400).json({ message: "Email, password, and role are required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = "USR" + Date.now();

    const newUser = new User({
      fullName: parentName || `${role} User`,
      email,
      password: hashedPassword,
      role,
      userId,
      studentRegNo: studentRegNo || null, // For parent accounts
    });

    await newUser.save();

    res.status(201).json({ 
      message: `${role} account created successfully`,
      user: {
        email,
        role,
        userId
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { loginId, password } = req.body;

    if (!loginId || !password)
      return res.status(400).json({ message: "Login ID and password required" });

    const user = await User.findOne({
      $or: [{ email: loginId }, { userId: loginId }],
    });

    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" });

    res.status(200).json({
      message: "Login successful",
      user: {
        fullName: user.fullName,
        role: user.role,
        email: user.email,
        userId: user.userId,
        selectedLocation: user.selectedLocation || "",
        selectedSchool: user.selectedSchool || "",
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
