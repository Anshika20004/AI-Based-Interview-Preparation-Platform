const Interview = require('../models/Interview');

exports.calculateReadinessScore = async (userId) => {
  try {
    const interviews = await Interview.find({
      userId,
      status: 'completed'
    });

    if (interviews.length === 0) return 0;

    const avgScore = interviews.reduce((sum, i) => sum + i.overallScore, 0) / interviews.length;
    return Math.min(avgScore * 1.2, 100); // Scale to 100
  } catch (error) {
    console.error('Analytics calculation error:', error);
    throw error;
  }
};

exports.getCategoryStats = async (userId) => {
  try {
    const interviews = await Interview.find({ userId });

    const stats = {};
    interviews.forEach(interview => {
      if (!stats[interview.category]) {
        stats[interview.category] = {
          category: interview.category,
          count: 0,
          totalScore: 0,
          avgScore: 0
        };
      }
      stats[interview.category].count += 1;
      stats[interview.category].totalScore += interview.overallScore;
    });

    Object.keys(stats).forEach(key => {
      stats[key].avgScore = stats[key].totalScore / stats[key].count;
    });

    return stats;
  } catch (error) {
    console.error('Category stats error:', error);
    throw error;
  }
};
