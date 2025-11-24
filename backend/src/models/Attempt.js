const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    score: { type: Number, required: true },
    accuracy: Number,
    elapsedSeconds: Number,
    answers: [
      {
        question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
        selected: String,
        correct: Boolean,
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model('Attempt', attemptSchema);


