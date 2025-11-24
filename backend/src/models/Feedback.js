const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, required: true },
    message: { type: String, required: true },
    sentiment: {
      type: String,
      enum: ['love', 'idea', 'issue'],
      default: 'love',
    },
    handled: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Feedback', feedbackSchema);


