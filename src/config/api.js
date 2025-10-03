import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('Error', error.response.data)
      console.error('Status:', error.response.status)
    } else if (error.request) {
      console.error('No hay repuesta del servidor')
    } else {
      console.error('Error', error.message)
    }
    return Promise.reject(error)
  },
)

export default api
