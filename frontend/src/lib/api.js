import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8040'

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 12000,
})

// Create a lead. source: quote_storage | quote_logistics | quote_packers | contact | service_page
export async function createLead(payload) {
  const { data } = await api.post('/api/leads', payload)
  return data
}

export default api
