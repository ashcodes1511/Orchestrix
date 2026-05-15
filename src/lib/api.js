import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('API Error:', err.message)
    return Promise.reject(err)
  }
)

export const submitLead  = (data) => api.post('/webhook/partner-form', data)
export const getLeads    = ()     => api.get('/leads')
export const getLead     = (id)   => api.get(`/leads/${id}`)
export const getMetrics  = ()     => api.get('/metrics')
export const triggerDemo = ()     => api.post('/demo/run')
export const getPipeline = (id)   => api.get(`/pipeline/${id}`)

export default api
