import axios from 'axios'

// Talks to the Spring Boot backend
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000
})

// Talks directly to the FastAPI AI service (when not proxied through backend)
export const aiApi = axios.create({
  baseURL: import.meta.env.VITE_AI_BASE_URL || 'http://localhost:8000',
  timeout: 15000
})

// Attach JWT automatically once auth (Phase 2) is implemented
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('geovend_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
