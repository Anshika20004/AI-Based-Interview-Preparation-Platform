// src/services/analyticsService.js
import axiosInstance from "./api";

const analyticsService = {
  getOverview: async () => {
    try {
      // Backend endpoint bana dena: GET /api/analytics/overview
      const res = await axiosInstance.get("/analytics/overview");
      return res.data;
    } catch (error) {
      console.error("Analytics overview error:", error);
      return {
        totalInterviews: 0,
        avgScore: 0,
        completed: 0,
        improvement: 0
      };
    }
  }
};

export default analyticsService;
