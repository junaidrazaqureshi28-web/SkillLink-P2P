import axios from 'axios'

const baseURL = (import.meta.env.VITE_API_URL as string) || 'http://127.0.0.1:8000/api'

export const api = axios.create({ baseURL })

api.interceptors.request.use((config) => {
	const token = localStorage.getItem('access')
	if (token) {
		config.headers = config.headers || {}
		config.headers.Authorization = `Bearer ${token}`
	}
	return config
})
