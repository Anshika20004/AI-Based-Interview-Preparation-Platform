// backend/controllers/interviewController.js
import Interview from "../models/Interview.js";
import {
  generateQuestions as aiGenerateQuestions,
  generateFeedback as aiGenerateFeedback,
} from "../services/aiService.js";

/* =========================
   CREATE INTERVIEW
========================= */
export const createInterview = async (req, res) => {
  try {
    const { title, role, experience } = req.body;

    if (!title || !role || !experience) {
      return res.status(400).json({ message: "All fields required" });
    }

    const interview = await Interview.create({
      user: req.user._id,
      title,
      role,
      experience,
      status: "created",
    });

    res.status(201).json({
      message: "Interview created successfully",
      interview,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET MY INTERVIEWS
========================= */
export const getMyInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user._id,
    });

    res.status(200).json({
      success: true,
      count: interviews.length,
      interviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GENERATE QUESTIONS (AI)
========================= */
export const generateQuestions = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    // 🔹 yahan AI se questions
    const questions = await aiGenerateQuestions(
      interview.role,
      interview.experience
    );

    // agar sirf strings aaye to object me wrap
    interview.questions = questions.map((q) => ({
      question: typeof q === "string" ? q : q.question,
      answer: "",
    }));
    interview.status = "questions_generated";

    await interview.save();

    res.status(200).json({
      message: "Questions generated successfully",
      questions: interview.questions,
    });
  } catch (error) {
    console.error("Error generating questions:", error.message);
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   SUBMIT ANSWER
========================= */
export const submitAnswer = async (req, res) => {
  try {
    const { questionIndex, answer } = req.body;

    if (questionIndex === undefined || !answer) {
      return res
        .status(400)
        .json({ message: "questionIndex and answer required" });
    }

    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    if (!interview.questions[questionIndex]) {
      return res.status(400).json({ message: "Invalid question index" });
    }

    interview.questions[questionIndex].answer = answer;
    interview.status = "in_progress";

    await interview.save();

    res.status(200).json({
      message: "Answer submitted successfully",
      interview,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GENERATE FEEDBACK (AI)
========================= */
export const generateFeedback = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    // questions -> [{question, answer}] array
    const qaPairs = interview.questions.map((q) => ({
      question: q.question,
      answer: q.answer || "",
    }));

    const feedback = await aiGenerateFeedback(interview.role, qaPairs);

    interview.feedback = feedback;
    interview.status = "completed";

    await interview.save();

    res.status(200).json({
      message: "Feedback generated successfully",
      feedback,
    });
  } catch (error) {
    console.error("Error generating feedback:", error.message);
    res.status(500).json({ message: error.message });
  }
};

