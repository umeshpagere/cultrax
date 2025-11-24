const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Feedback = require('../models/Feedback');
const Attempt = require('../models/Attempt');
const seedData = require('../data/seedData');

const seedDatabase = async () => {
  await Promise.all([
    User.deleteMany(),
    Quiz.deleteMany(),
    Question.deleteMany(),
    Feedback.deleteMany(),
    Attempt.deleteMany(),
  ]);

  const users = await User.insertMany(seedData.users);
  const quizzes = await Quiz.insertMany(seedData.quizzes);

  for (const question of seedData.questions) {
    const quiz = quizzes[question.quizIndex];
    if (!quiz) continue;
    const created = await Question.create({
      ...question,
      quiz: quiz._id,
      order: quiz.questions.length + 1,
    });
    quiz.questions.push(created._id);
    await quiz.save();
  }

  await Feedback.insertMany(seedData.feedback);

  return {
    users: users.length,
    quizzes: quizzes.length,
    questions: seedData.questions.length,
    feedback: seedData.feedback.length,
  };
};

module.exports = seedDatabase;


