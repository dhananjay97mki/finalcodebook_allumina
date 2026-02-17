const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

/* ================================
   GET MAP USERS (PROTECTED)
================================ */
router.get('/users', protect, async (req, res) => {
  try {
    const users = await User.find({
      status: 'approved',
      'location.lat': { $ne: null },
      'location.lng': { $ne: null },
    }).select('name graduationYear city company jobRole location course');

    res.json(users);
  } catch {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

/* ================================
   SEARCH USERS (PROTECTED)
================================ */
router.get('/search', protect, async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) return res.json([]);

    const regex = new RegExp(q, 'i');

    const users = await User.find({
      status: 'approved',
      $or: [
        { name: regex },
        { city: regex },
        { graduationYear: regex },
        { course: regex },
        { company: regex },
        { jobRole: regex },
      ],
      'location.lat': { $ne: null },
      'location.lng': { $ne: null },
    }).select('name graduationYear city company jobRole location course');

    res.json(users);
  } catch {
    res.status(500).json({ message: 'Search failed' });
  }
});

module.exports = router;
