import express from "express";
import { generateQuestions } from "../controllers/interviewController.js";
import { submitAnswer } from "../controllers/interviewController.js";
import { generateFeedback } from "../controllers/interviewController.js";



import {
  createInterview,
  getMyInterviews
} from "../controllers/interviewController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createInterview);
router.get("/my", protect, getMyInterviews);
router.post("/:id/questions", protect, generateQuestions);
router.post("/:id/answer", protect, submitAnswer);
router.post("/:id/feedback", protect, generateFeedback);




export default router;


