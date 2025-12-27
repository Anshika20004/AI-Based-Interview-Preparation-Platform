module.exports = {
  INTERVIEW_CATEGORIES: ['technical', 'hr', 'behavioral', 'mock'],
  DIFFICULTY_LEVELS: ['easy', 'medium', 'hard'],
  QUESTION_TYPES: ['mcq', 'descriptive', 'coding'],
  USER_ROLES: ['candidate', 'interviewer', 'admin'],
  INTERVIEW_STATUS: ['pending', 'in-progress', 'completed'],
  QUESTION_STATUS: ['draft', 'approved', 'rejected'],
  
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100
  },

  TIME_LIMITS: {
    INTERVIEW_TIMEOUT: 3600, // 1 hour in seconds
    QUESTION_TIMEOUT: 300,   // 5 minutes
    SESSION_TIMEOUT: 86400   // 24 hours
  },

  SCORING: {
    MIN_SCORE: 0,
    MAX_SCORE: 10,
    PASSING_PERCENTAGE: 60
  },

  EMAIL_TEMPLATES: {
    WELCOME: 'welcome',
    INTERVIEW_RESULT: 'interview-result',
    REMINDER: 'reminder'
  }
};
