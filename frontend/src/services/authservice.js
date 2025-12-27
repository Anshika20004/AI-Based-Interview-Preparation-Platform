import axios from 'axios'
import { useAuthStore } from '../store/authStore'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

/* Axios instance */
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

/* Request Interceptor → attach token automatically */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

/* Response Interceptor → normalize errors */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong'

    return Promise.reject(new Error(message))
  }
)

/* Auth Service */
const authService = {
  register: async (name, email, password) => {
    const { data } = await axiosInstance.post('/auth/register', {
      name,
      email,
      password
    })
    return data
  },

  login: async (email, password) => {
    const { data } = await axiosInstance.post('/auth/login', {
      email,
      password
    })
    return data
  },

  getCurrentUser: async () => {
    const { data } = await axiosInstance.get('/auth/me')
    return data
  },

  updateProfile: async (updates) => {
    const { data } = await axiosInstance.put('/auth/profile', updates)
    return data
  }
}

export default authService
