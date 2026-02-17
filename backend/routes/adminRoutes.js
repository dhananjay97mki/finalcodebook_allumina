const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, admin } = require('../middleware/authMiddleware');

// ================================
// GET PENDING USER REQUESTS
// ================================
router.get('/requests', protect, admin, async (req, res) => {
  try {
    const users = await User.find({ status: 'pending' })
      .select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================================
// GET APPROVED USERS (ADMIN TABLE)
// ================================
router.get('/approved-users', protect, admin, async (req, res) => {
  try {
    const users = await User.find({ status: 'approved' })
      .select('name email graduationYear city jobRole company');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================================
// ✅ GET APPROVED USERS COUNT
// ================================
router.get('/approved-count', protect, admin, async (req, res) => {
  try {
    const count = await User.countDocuments({ status: 'approved' });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================================
// APPROVE USER
// ================================
router.put('/approve/:id', protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = 'approved';
    await user.save();

    res.json({ message: 'User approved' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================================
// REJECT USER
// ================================
router.put('/reject/:id', protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = 'rejected';
    await user.save();

    res.json({ message: 'User rejected' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
