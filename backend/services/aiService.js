// backend/services/aiService.js
import "dotenv/config"; 
import OpenAI from "openai";

// Debug: dekhne ke liye key aa rahi hai ya nahi
console.log("OPENAI KEY (start):", process.env.OPENAI_API_KEY?.slice(0, 10));

const client = new OpenAI({
  // pehle env se lo; agar kisi reason se undefined ho to direct string (optional)
  apiKey: process.env.OPENAI_API_KEY || "sk-prj-", // yahan apni key ka exact value daal sakti ho
});

// 1) AI QUESTIONS
export const generateQuestions = async (role, experience) => {
  const prompt = `Generate exactly 8 technical interview questions for ${role} role with ${experience} years of experience.
Return ONLY a valid JSON array of strings like:
["Question 1?", "Question 2?", ...]`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 400,
  });

  return JSON.parse(completion.choices[0].message.content);
};

// 2) AI FEEDBACK
export const generateFeedback = async (role, qaPairs) => {
  const prompt = `You are an expert interviewer for ${role}.
Given the following questions and answers, give feedback as JSON:
{
  "summary": "2 sentence overall summary",
  "strengths": ["point1", "point2"],
  "improvements": ["point1", "point2"],
  "score": 0-10
}

Questions and answers: ${JSON.stringify(qaPairs)}
`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 500,
  });

  return JSON.parse(completion.choices[0].message.content);
};

// 3) RESUME ANALYSIS (OPTIONAL – use later)
export const analyzeResumeWithAI = async ({
  resumeText,
  targetRole,
  jobDescription,
}) => {
  const prompt = `
You are an expert technical recruiter.
Evaluate the resume for the role: "${targetRole}".

Job description:
${jobDescription || "Not provided"}

Resume:
${resumeText}

Return ONLY JSON:
{
  "score": number,
  "summary": string,
  "strengths": [string],
  "gaps": [string],
  "suggested_keywords": [string]
}
`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a professional resume screener." },
      { role: "user", content: prompt },
    ],
    max_tokens: 600,
    temperature: 0.4,
  });

  const content = completion.choices[0].message.content || "{}";
  const match = content.match(/\{[\s\S]*\}/);
  return match ? JSON.parse(match[0]) : null;
};
