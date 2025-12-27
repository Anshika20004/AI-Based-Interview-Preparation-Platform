import express from 'express';
import {
  generateQuestions,
  analyzeAnswer,
  analyzeResume
} from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/generate-questions', generateQuestions);
router.post('/analyze-answer', analyzeAnswer);
router.post('/analyze-resume', analyzeResume);

export default router;
