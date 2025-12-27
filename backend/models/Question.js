const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: String,
    category: {
      type: String,
      required: true
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true
    },
    type: {
      type: String,
      enum: ['mcq', 'descriptive', 'coding'],
      default: 'descriptive'
    },
    correctAnswer: {
      type: String,
      required: true
    },
    options: {
      type: [String],
      default: []
    },
    explanation: String,
    hints: [String],
    tags: [String],
    aiGenerated: {
      type: Boolean,
      default: true
    },
    status: {
      type: String,
      enum: ['draft', 'approved', 'rejected'],
      default: 'approved'
    },
    attemptCount: {
      type: Number,
      default: 0
    },
    successRate: {
      type: Number,
      default: 0
    },
    createdBy: mongoose.Schema.Types.ObjectId,
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Question', questionSchema);
