const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    totalInterviews: {
      type: Number,
      default: 0
    },
    completedInterviews: {
      type: Number,
      default: 0
    },
    averageScore: {
      type: Number,
      default: 0
    },
    categoryWiseAnalysis: [
      {
        category: String,
        attempted: Number,
        correct: Number,
        accuracy: Number
      }
    ],
    difficultyWiseAnalysis: [
      {
        difficulty: String,
        attempted: Number,
        correct: Number,
        accuracy: Number
      }
    ],
    performanceTrend: [
      {
        date: Date,
        score: Number,
        category: String
      }
    ],
    readinessScore: {
      type: Number,
      default: 0
    },
    skillsToImprove: [String],
    strengths: [String],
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

module.exports = mongoose.model('Analytics', analyticsSchema);
