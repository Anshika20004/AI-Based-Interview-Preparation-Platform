const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('./env');

let genAI = null;

const initializeAI = () => {
  try {
    genAI = new GoogleGenerativeAI(config.GEMINI_API_KEY);
    console.log('✅ Gemini AI initialized successfully');
    return genAI;
  } catch (error) {
    console.error('❌ Failed to initialize Gemini AI:', error.message);
    throw error;
  }
};

const getAIModel = () => {
  if (!genAI) {
    initializeAI();
  }
  return genAI.getGenerativeModel({ model: 'gemini-pro' });
};

module.exports = {
  initializeAI,
  getAIModel,
  genAI: () => genAI
};
