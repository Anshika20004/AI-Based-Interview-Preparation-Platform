import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
})

const aiService = {
  generateQuestions: async (token, data) => {
    const { data: response } = await axiosInstance.post('/ai/generate-questions', data, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response
  },

  analyzeAnswer: async (token, data) => {
    const { data: response } = await axiosInstance.post('/ai/analyze-answer', data, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response
  },

  analyzeResume: async (token, data) => {
    const { data: response } = await axiosInstance.post('/ai/analyze-resume', data, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response
  }
}

export default aiService
