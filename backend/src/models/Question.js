const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema(
  {
    label: String,
    value: String,
    text: String,
  },
  { _id: false },
);

const questionSchema = new mongoose.Schema(
  {
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    prompt: { type: String, required: true },
    order: Number,
    options: [optionSchema],
    correctOption: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model('Question', questionSchema);


