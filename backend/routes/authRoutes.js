const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// ================================
// SIGNUP
// ================================
router.post('/signup', async (req, res) => {
  const {
    name,
    email,
    password,
    role,
    graduationYear,
    course,
    collegeName,
    enrollmentNumber,
  } = req.body;

  try {
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Name, email and password are required' });
    }

    if (role !== 'admin') {
      if (!collegeName || !enrollmentNumber) {
        return res.status(400).json({
          message:
            'College name and enrollment number are required for student/alumni',
        });
      }
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    if (enrollmentNumber) {
      const dup = await User.findOne({ enrollmentNumber, collegeName });
      if (dup) {
        return res.status(400).json({
          message:
            'An account with this enrollment number at this college already exists',
        });
      }
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      graduationYear,
      course,
      collegeName,
      enrollmentNumber,
      status: 'pending',
      isActive: false,
    });

    res
      .status(201)
      .json({ message: 'Signup successful. Wait for admin approval.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================================
// LOGIN (FINAL – SINGLE SOURCE)
// ================================
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res
        .status(401)
        .json({ message: 'Invalid email or password' });
    }

    if (user.status !== 'approved') {
      return res
        .status(403)
        .json({ message: 'Account not approved yet' });
    }

    // ✅ LOCKED RESPONSE CONTRACT (DO NOT CHANGE)
    res.status(200).json({
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================================
// PREFILL SIGNUP FORM (TOKEN)
// ================================
router.get('/prefill/:token', async (req, res) => {
  try {
    const user = await User.findOne({
      signupToken: req.params.token,
      isActive: false,
    });

    if (!user) {
      return res
        .status(400)
        .json({ message: 'Invalid or expired link' });
    }

    res.json({
      name: user.name,
      email: user.email,
      collegeName: user.collegeName,
      enrollmentNumber: user.enrollmentNumber,
      graduationYear: user.graduationYear,
      course: user.course,
    });
  } catch (err) {
    res.status(500).json({ message: 'Token verification failed' });
  }
});

// ================================
// COMPLETE SIGNUP (TOKEN BASED)
// ================================
router.post('/complete-signup', async (req, res) => {
  try {
    const { token, password } = req.body;

    const user = await User.findOne({ signupToken: token });

    if (!user) {
      return res
        .status(400)
        .json({ message: 'Invalid signup token' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.isActive = true;
    user.signupToken = null;

    await user.save();

    res.json({ message: 'Signup completed successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed' });
  }
});

module.exports = router;
