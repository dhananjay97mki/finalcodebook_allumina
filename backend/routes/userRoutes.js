const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

/* ================================
   GET ALL APPROVED USERS (FOR CHAT)
================================ */
router.get("/", protect, async (req, res) => {
  try {
    const users = await User.find({ status: "approved" })
      .select("_id name email role profileImage");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});


/* ================================
   GET LOGGED-IN USER PROFILE
================================ */
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
  } catch {
    res.status(500).json({ message: "Profile load failed" });
  }
});

/* ================================
   UPDATE PROFILE
================================ */
router.put(
  "/profile",
  protect,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      const user = await User.findById(req.user._id);

      Object.assign(user, req.body);

      if (req.file) user.profileImage = req.file.path;

      if (req.body.lat && req.body.lng) {
        user.location = {
          lat: Number(req.body.lat),
          lng: Number(req.body.lng),
        };
      }

      await user.save();

      res.json({ message: "Profile updated", user });
    } catch {
      res.status(500).json({ message: "Profile update failed" });
    }
  }
);

module.exports = router;
