import { toast } from '@/store/useToast'
import { useAuthStore } from '@/store/auth'
import { useComponentController } from '@/store/componentController'
import { getErrorMessage } from './handleError'

const BASE_URL = 'https://dummyjson.com'
const DEFAULT_TIMEOUT = 10000

export function isCancel(error) {
    return error?.name === 'AbortError' || error?.code === 'ERR_CANCELED'
}

function buildUrl(endpoint, params) {
    const cleanPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    const url = new URL(`${BASE_URL}${cleanPath}`)

    if (params) {
        for (const [key, value] of Object.entries(params)) {
            if (value !== undefined && value !== null) {
                url.searchParams.set(key, String(value))
            }
        }
    }

    return url.toString()
}

async function request(method, endpoint, { params, body, signal, headers = {}, timeout = DEFAULT_TIMEOUT, silent = false } = {}) {
    const auth = useAuthStore()
    const requestHeaders = {
        'Content-Type': 'application/json',
        ...headers,
    }

    if (auth.token) {
        requestHeaders.Authorization = `Bearer ${auth.token}`
    }

    const timeoutController = new AbortController()
    let didTimeout = false
    const timer = timeout > 0
        ? setTimeout(() => {
            didTimeout = true
            timeoutController.abort()
        }, timeout)
        : null

    const externalSignal = signal instanceof AbortSignal ? signal : null
    const onExternalAbort = () => timeoutController.abort()

    if (externalSignal) {
        if (externalSignal.aborted) {
            if (timer) clearTimeout(timer)
            const abortErr = new DOMException('Request aborted', 'AbortError')
            throw abortErr
        }
        externalSignal.addEventListener('abort', onExternalAbort, { once: true })
    }

    try {
        const response = await fetch(buildUrl(endpoint, params), {
            method,
            headers: requestHeaders,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: timeoutController.signal,
        })

        const contentType = response.headers.get('content-type') || ''
        const data = contentType.includes('application/json')
            ? await response.json().catch(() => null)
            : await response.text().catch(() => null)

        if (!response.ok) {
            const error = new Error(data?.message || `Request failed with status ${response.status}`)
            error.response = { status: response.status, data }

            if (response.status === 401) {
                useAuthStore().logout()
                useComponentController().openModal('signin')
            }

            if (!silent) {
                toast.error(getErrorMessage(error))
            }

            throw error
        }

        return { data, status: response.status, headers: response.headers }
    } catch (error) {
        if (didTimeout) {
            const timeoutErr = new Error('Request timed out')
            timeoutErr.code = 'ECONNABORTED'
            if (!silent) {
                toast.error(getErrorMessage(timeoutErr))
            }
            throw timeoutErr
        }

        if (isCancel(error)) {
            throw error
        }

        if (!error.response) {
            error.request = true
            if (!silent) {
                toast.error(getErrorMessage(error))
            }
        }

        throw error
    } finally {
        if (timer) clearTimeout(timer)
        if (externalSignal) {
            externalSignal.removeEventListener('abort', onExternalAbort)
        }
    }
}

const http = {
    get: (endpoint, config = {}) => request('GET', endpoint, config),
    post: (endpoint, body, config = {}) => request('POST', endpoint, { ...config, body }),
}

export default http