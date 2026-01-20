import axios from 'axios'
import { jwtDecode } from 'jwt-decode'
const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const api = axios.create({
    baseURL: `${SERVER_URL}/api`,
    withCredentials: true
})

let accessToken = null
export const setToken = (token) => {
    accessToken = token
}

api.interceptors.request.use(async (config) => {
    if (accessToken) {
        const decoded = jwtDecode(accessToken)
        if (decoded.exp * 1000 < Date.now()) {
            const res = await api.post('/auth/refresh')
            accessToken = res.data.accessToken
        }

        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
})

export default api