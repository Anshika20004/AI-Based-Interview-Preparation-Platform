// src/services/resumeService.js
import axiosInstance from "./api";

const resumeService = {
  uploadResume: async (formData) => {
    const response = await axiosInstance.post("/resume/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data;
  }
};

export default resumeService;
