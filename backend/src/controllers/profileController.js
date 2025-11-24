const Attempt = require('../models/Attempt');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

exports.updateProfile = asyncHandler(async (req, res) => {
  const updates = {};
  ['firstName', 'lastName', 'preferences'].forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });
  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  }).select('-password');
  res.json(user);
});

exports.getStats = asyncHandler(async (req, res) => {
  const attempts = await Attempt.find({ user: req.user._id }).sort('-createdAt').limit(8);
  const total = attempts.length;
  const avgScore = total
    ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.score, 0) / total)
    : 0;
  const accuracy = total
    ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.accuracy, 0) / total)
    : 0;

  res.json({
    attempts: total,
    avgScore,
    accuracy,
    streak: req.user.stats?.streak || 0,
    chart: attempts
      .slice()
      .reverse()
      .map((attempt, index) => ({
        label: `Attempt ${index + 1}`,
        score: attempt.score,
      })),
  });
});

exports.getRecentAttempts = asyncHandler(async (req, res) => {
  const attempts = await Attempt.find({ user: req.user._id })
    .populate('quiz', 'title')
    .sort('-createdAt')
    .limit(5);
  res.json(
    attempts.map((attempt) => ({
      quiz: attempt.quiz?.title,
      score: attempt.score,
      accuracy: attempt.accuracy,
      date: attempt.createdAt,
    })),
  );
});

