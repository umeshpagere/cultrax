const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Attempt = require('../models/Attempt');
const Feedback = require('../models/Feedback');
const seedDatabase = require('../seed/seedRunner');
const asyncHandler = require('../utils/asyncHandler');

exports.getStats = asyncHandler(async (req, res) => {
  const [users, quizzes, attempts, feedback] = await Promise.all([
    User.countDocuments(),
    Quiz.countDocuments(),
    Attempt.countDocuments(),
    Feedback.countDocuments(),
  ]);

  res.json({ users, quizzes, attempts, feedback });
});

exports.seedSamples = asyncHandler(async (req, res) => {
  const summary = await seedDatabase();
  res.json(summary);
});


