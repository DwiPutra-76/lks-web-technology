import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8001/api',
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export function getErrors(error) {
  const data = error.response?.data

  if (data?.errors) {
    return Object.fromEntries(
      Object.entries(data.errors).map(([key, messages]) => [
        key,
        Array.isArray(messages) ? messages[0] : messages,
      ]),
    )
  }

  return {
    general: data?.message || 'Tidak dapat terhubung ke server.',
  }
}

export default api