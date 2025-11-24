const express = require('express');
const {
  updateProfile,
  getStats,
  getRecentAttempts,
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.put('/profile', protect, updateProfile);
router.get('/profile/stats', protect, getStats);
router.get('/attempts/recent', protect, getRecentAttempts);

module.exports = router;


