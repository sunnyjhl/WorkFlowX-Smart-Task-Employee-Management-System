import axios from 'axios'
import toast from 'react-hot-toast'

// API base URL (dev) or mock
const API_BASE = import.meta.env.DEV 
  ? 'http://localhost:5000/api' 
  : '/mock-api' // Offline fallback handled in contexts

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      toast.error('Session expired')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export { api }

