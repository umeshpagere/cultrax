const express = require('express');
const { body } = require('express-validator');
const {
  createFeedback,
  listFeedback,
} = require('../controllers/feedbackController');
const validateRequest = require('../middleware/validateRequest');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/',
  [body('email').isEmail(), body('message').isLength({ min: 5 })],
  validateRequest,
  createFeedback,
);

router.get('/', protect, authorizeRoles('admin'), listFeedback);

module.exports = router;


