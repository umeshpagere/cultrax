const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

exports.listQuizzes = asyncHandler(async (req, res) => {
  const quizzes = await Quiz.find({ isPublished: true }).populate('questions', '_id');
  const payload = quizzes.map((quiz) => ({
    _id: quiz._id,
    title: quiz.title,
    description: quiz.description,
    category: quiz.category,
    duration: quiz.duration,
    difficulty: quiz.difficulty,
    questionCount: quiz.questions.length,
    tags: quiz.tags,
  }));
  res.json({ quizzes: payload });
});

exports.getQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).populate('questions');
  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }
  res.json({ quiz });
});

exports.createQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.create(req.body);
  res.status(201).json({ quiz });
});

exports.addQuestion = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }
  const question = await Question.create({
    ...req.body,
    quiz: quiz._id,
    order: quiz.questions.length + 1,
  });
  quiz.questions.push(question._id);
  await quiz.save();
  res.status(201).json({ question });
});

exports.startAttempt = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).select('duration title');
  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }
  res.json({ quiz, startedAt: new Date() });
});

exports.submitAttempt = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).populate('questions');
  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }

  const { answers = {}, elapsedSeconds = 0 } = req.body;
  let correct = 0;
  const attemptAnswers = quiz.questions.map((question) => {
    const selected = answers[question.order] || answers[question._id] || null;
    const isCorrect = selected === question.correctOption;
    if (isCorrect) correct += 1;
    return {
      question: question._id,
      selected,
      correct: isCorrect,
    };
  });

  const score = Math.round((correct / quiz.questions.length) * 100);
  const accuracy = score;

  const attempt = await Attempt.create({
    user: req.user._id,
    quiz: quiz._id,
    score,
    accuracy,
    elapsedSeconds,
    answers: attemptAnswers,
  });

  await User.findByIdAndUpdate(req.user._id, {
    $inc: { 'stats.attempts': 1 },
    $set: { 'stats.avgScore': score, 'stats.accuracy': accuracy },
  });

  res.json({ attempt, score, accuracy });
});

