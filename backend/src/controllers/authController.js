import bcrypt from "bcryptjs";

import User from "../models/User.js";

import generateToken from "../utils/generateToken.js";

import asyncHandler from "../middleware/asyncHandler.js";


// ======================================================
// @desc    Register New User
// @route   POST /api/auth/register
// @access  Public
// ======================================================

export const registerUser = asyncHandler(async (req, res) => {

  let { fullName, email, password } = req.body;

  // =====================================
  // Validate Input
  // =====================================

  if (!fullName || !email || !password) {
    res.status(400);
    throw new Error("All fields are required.");
  }

  // =====================================
  // Normalize Input
  // =====================================

  fullName = fullName.trim();
  email = email.trim().toLowerCase();

  // =====================================
  // Check Existing User
  // =====================================

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    res.status(409);
    throw new Error("Email already exists.");
  }

  // =====================================
  // Hash Password
  // =====================================

  const hashedPassword = await bcrypt.hash(password, 10);

  // =====================================
  // Create User
  // =====================================

  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
  });

  // =====================================
  // Response
  // =====================================

  return res.status(201).json({
    success: true,
    message: "User registered successfully.",
    token: generateToken(user._id),
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
    },
  });

});


// ======================================================
// @desc    Login User
// @route   POST /api/auth/login
// @access  Public
// ======================================================

export const loginUser = asyncHandler(async (req, res) => {

  let { email, password } = req.body;

  // =====================================
  // Validate Input
  // =====================================

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  // =====================================
  // Normalize Email
  // =====================================

  email = email.trim().toLowerCase();

  // =====================================
  // Find User
  // =====================================

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  // =====================================
  // Compare Password
  // =====================================

  const isPasswordMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatch) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  // =====================================
  // Response
  // =====================================

  return res.status(200).json({
    success: true,
    message: "Login successful.",
    token: generateToken(user._id),
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });

});


// ======================================================
// @desc    Get Logged-in User Profile
// @route   GET /api/auth/profile
// @access  Private
// ======================================================

export const getProfile = asyncHandler(async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
});


// ======================================================
// @desc    Update Logged-in User Profile
// @route   PUT /api/auth/profile
// @access  Private
// ======================================================

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  const { fullName, phone, location, avatarUrl, preferences } = req.body;

  if (fullName) user.fullName = fullName.trim();
  if (phone !== undefined) user.phone = phone;
  if (location !== undefined) user.location = location;
  if (avatarUrl !== undefined) {
    user.avatarUrl = avatarUrl;
    user.profileImage = avatarUrl;
  }
  if (preferences) {
    user.preferences = {
      ...user.preferences,
      ...preferences,
    };
  }

  const updatedUser = await user.save();

  return res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    user: {
      id: updatedUser._id,
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      phone: updatedUser.phone,
      location: updatedUser.location,
      avatarUrl: updatedUser.avatarUrl,
      preferences: updatedUser.preferences,
    },
  });
});