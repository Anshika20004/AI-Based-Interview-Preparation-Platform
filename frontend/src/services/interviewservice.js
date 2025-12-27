import axiosInstance from "./api";

/* ======================
   INTERVIEW SERVICE
====================== */
const interviewService = {
  // 1️⃣ Create interview  → POST /api/interview
  createInterview: async (data) => {
    const res = await axiosInstance.post("/interview", data);
    return res.data;
  },

  // 2️⃣ Get my interviews → GET /api/interview/my
  getMyInterviews: async () => {
    const res = await axiosInstance.get("/interview/my");
    return res.data; // { success, count, interviews }
  },

  // 3️⃣ Generate questions → POST /api/interview/:id/questions
  generateQuestions: async (id) => {
    const res = await axiosInstance.post(`/interview/${id}/questions`);
    return res.data;
  },

  // 4️⃣ Submit answer → POST /api/interview/:id/answer
  submitAnswer: async (id, data) => {
    const res = await axiosInstance.post(`/interview/${id}/answer`, data);
    return res.data;
  },

  // 5️⃣ Generate AI feedback → POST /api/interview/:id/feedback
  generateFeedback: async (id) => {
    const res = await axiosInstance.post(`/interview/${id}/feedback`);
    return res.data;
  },
};

export default interviewService;
