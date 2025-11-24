const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    category: String,
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    duration: { type: Number, default: 10 },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    isPublished: { type: Boolean, default: true },
    tags: [String],
  },
  { timestamps: true },
);

module.exports = mongoose.model('Quiz', quizSchema);


