const Feedback = require('../models/Feedback');
const asyncHandler = require('../utils/asyncHandler');

exports.createFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.create(req.body);
  res.status(201).json(feedback);
});

exports.listFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.find().sort('-createdAt');
  res.json({ feedback });
});


