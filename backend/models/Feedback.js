const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    interviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interview',
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    overallFeedback: String,
    questionFeedback: [
      {
        questionId: mongoose.Schema.Types.ObjectId,
        feedback: String,
        rating: {
          type: Number,
          min: 1,
          max: 5
        }
      }
    ],
    strengths: [String],
    areasForImprovement: [String],
    suggestions: [String],
    readinessScore: {
      type: Number,
      min: 0,
      max: 100
    },
    recommendedTopics: [String],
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

module.exports = mongoose.model('Feedback', feedbackSchema);
