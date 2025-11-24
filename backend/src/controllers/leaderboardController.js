const dayjs = require('dayjs');
const Attempt = require('../models/Attempt');
const asyncHandler = require('../utils/asyncHandler');

exports.getLeaderboard = asyncHandler(async (req, res) => {
  const { range = 'weekly' } = req.query;
  let startDate;

  if (range === 'weekly') startDate = dayjs().subtract(7, 'day');
  if (range === 'monthly') startDate = dayjs().subtract(30, 'day');

  const matchStage = startDate ? { createdAt: { $gte: startDate.toDate() } } : {};

  const entries = await Attempt.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$user',
        points: { $sum: '$score' },
        attempts: { $sum: 1 },
      },
    },
    { $sort: { points: -1 } },
    { $limit: 20 },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'user',
      },
    },
    { $unwind: '$user' },
    {
      $project: {
        _id: 0,
        user: { $concat: ['$user.firstName', ' ', '$user.lastName'] },
        score: '$points',
        attempts: 1,
      },
    },
  ]);

  res.json({ range, entries });
});


