import { GoogleGenerativeAI } from '@google/generative-ai';
import Question from '../models/Question.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateQuestions = async (req, res) => {
  try {
    const { category, difficulty, count = 5, topicFocus } = req.body;

    const prompt = `Generate ${count} interview questions for ${category} at ${difficulty} level${topicFocus ? ` focusing on ${topicFocus}` : ''}.
    
    Format each question as JSON with these fields:
    {
      "title": "question text",
      "correctAnswer": "expected answer",
      "hints": ["hint1", "hint2"],
      "explanation": "explanation"
    }
    
    Return as a JSON array.`;

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON from response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    const questionsData = JSON.parse(jsonMatch ? jsonMatch : '[]');

    // Save questions to database
    const savedQuestions = await Question.insertMany(
      questionsData.map(q => ({
        ...q,
        category,
        difficulty,
        aiGenerated: true
      }))
    );

    res.status(201).json({
      success: true,
      message: 'Questions generated successfully',
      questions: savedQuestions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const analyzeAnswer = async (req, res) => {
  try {
    const { question, userAnswer, correctAnswer } = req.body;

    const prompt = `
    Question: ${question}
    User's Answer: ${userAnswer}
    Correct Answer: ${correctAnswer}
    
    Analyze the user's answer and provide:
    1. Score (0-100)
    2. Is it correct? (yes/no)
    3. Strengths in the answer
    4. Areas for improvement
    5. Brief feedback
    
    Respond in JSON format with these exact fields:
    {
      "score": number,
      "isCorrect": boolean,
      "strengths": [string],
      "improvements": [string],
      "feedback": string
    }`;

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const feedback = JSON.parse(jsonMatch ? jsonMatch : '{}');

    res.status(200).json({
      success: true,
      feedback
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const analyzeResume = async (req, res) => {
  try {
    const { resumeText, jobRole } = req.body;

    const prompt = `
    Analyze this resume for a ${jobRole} position:
    
    ${resumeText}
    
    Provide in JSON format:
    {
      "extractedSkills": [string],
      "skillGaps": [string],
      "strengths": [string],
      "improvements": [string],
      "atsScore": number,
      "recommendations": [string]
    }`;

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const analysis = JSON.parse(jsonMatch ? jsonMatch : '{}');

    res.status(200).json({
      success: true,
      analysis
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
