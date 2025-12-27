import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: String,
    role: String,
    experience: String,

    questions: [
      {
        question: String,
        answer: {
          type: String,
          default: ""
        }
      }
    ],

    // 👇 FEEDBACK SECTION
    feedback: {
      score: {
        type: Number,
        default: 0
      },
      strengths: {
        type: [String],
        default: []
      },
      weaknesses: {
        type: [String],
        default: []
      },
      suggestions: {
        type: [String],
        default: []
      }
    },

    status: {
      type: String,
      default: "created"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Interview", interviewSchema);

