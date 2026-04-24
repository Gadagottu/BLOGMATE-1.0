import axios from 'axios'

const API_BASE_URL = 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const blogAPI = {
  // Get all blogs
  getAllBlogs: async (domain = null, limit = null) => {
    const params = {}
    if (domain) params.domain = domain
    if (limit) params.limit = limit
    const response = await api.get('/blogs', { params })
    return response.data
  },

  // Get single blog
  getBlog: async (domain, slug) => {
    const response = await api.get(`/blog/${domain}/${slug}`)
    return response.data
  },

  // Generate new blog
  generateBlog: async (data) => {
    const response = await api.post('/generate', data)
    return response.data
  },

  // Get statistics
  getStatistics: async () => {
    const response = await api.get('/stats')
    return response.data
  },
}

export default api
