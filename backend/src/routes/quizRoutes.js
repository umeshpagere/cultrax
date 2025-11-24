const express = require('express');
const { body } = require('express-validator');
const {
  listQuizzes,
  getQuiz,
  createQuiz,
  addQuestion,
  startAttempt,
  submitAttempt,
} = require('../controllers/quizController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.get('/', listQuizzes);
router.get('/:id', getQuiz);

router.post(
  '/',
  protect,
  authorizeRoles('admin'),
  [body('title').notEmpty()],
  validateRequest,
  createQuiz,
);

router.post(
  '/:id/questions',
  protect,
  authorizeRoles('admin'),
  [body('prompt').notEmpty(), body('options').isArray({ min: 2 })],
  validateRequest,
  addQuestion,
);

router.post('/:id/attempts', protect, startAttempt);
router.post('/:id/attempts/submit', protect, submitAttempt);

module.exports = router;


