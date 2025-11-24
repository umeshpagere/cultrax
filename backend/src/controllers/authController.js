const generateToken = require('../utils/generateToken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const sendAuthResponse = (user, res) => {
  const token = generateToken(user._id);
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.json({
    token,
    user,
  });
};

exports.register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const user = await User.create({ firstName, lastName, email, password });
  return sendAuthResponse({ ...user.toObject(), password: undefined }, res);
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  return sendAuthResponse({ ...user.toObject(), password: undefined }, res);
});

exports.getMe = asyncHandler(async (req, res) => {
  res.json(req.user);
});


