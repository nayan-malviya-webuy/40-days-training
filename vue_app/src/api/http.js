import axios from 'axios'
import { toast } from '@/store/useToast'
import { useAuthStore } from '@/store/auth'
import { useComponentController } from '@/store/componentController'
import { getErrorMessage } from './handleError'

const BASE_URL = 'https://dummyjson.com'

const http = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use((config) => {
    const auth = useAuthStore()
    if (auth.token) {
        config.headers.Authorization = `Bearer ${auth.token}`
    }
    return config
})

http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (axios.isCancel(error)) {
            return Promise.reject(error)
        }

        if (error.response?.status === 401) {
            useAuthStore().logout()
            useComponentController().openModal('signin')
        }

        if (!error.config?.silent) {
            toast.error(getErrorMessage(error))
        }

        return Promise.reject(error)
    }
)

export default http