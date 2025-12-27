const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { verifyToken } = require('../middleware/auth');
import * as analyticsController from '../controllers/analyticsController.js';

router.get('/user', verifyToken, analyticsController.getUserAnalytics);
router.get('/performance-trend', verifyToken, analyticsController.getPerformanceTrend);
router.get('/readiness-score', verifyToken, analyticsController.getReadinessScore);
router.get('/category-analysis', verifyToken, analyticsController.getCategoryAnalysis);

module.exports = router;

