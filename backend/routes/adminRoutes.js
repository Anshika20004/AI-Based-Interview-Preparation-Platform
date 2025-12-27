const express = require('express');
const router = express.Router();
const { verifyToken, authorize } = require('../middleware/auth');
const User = require('../models/User');
const Interview = require('../models/Interview');

// Get dashboard stats
router.get('/dashboard-stats', verifyToken, authorize('admin'), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalInterviews = await Interview.countDocuments();
    const completedInterviews = await Interview.countDocuments({ status: 'completed' });

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalInterviews,
        completedInterviews
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// List all users
router.get('/users', verifyToken, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({
      success: true,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

