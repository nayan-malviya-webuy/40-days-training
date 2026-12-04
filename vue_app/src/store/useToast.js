import { reactive } from 'vue'


const defaults = {
    duration: 3000,            
    position: 'bottom-center', 
    type: 'default',           
    class: '',                 
}

const toasts = reactive([])
const timers = new Map()
let nextId = 1

function remove(id) {
    clearTimeout(timers.get(id))
    timers.delete(id)
    const i = toasts.findIndex(t => t.id === id)
    if (i !== -1) toasts.splice(i, 1)
}

function show(message, options = {}) {
    const id = nextId++
    const config = { ...defaults, ...options }

    toasts.push({ id, message, ...config })

    if (config.duration > 0) {
        timers.set(id, setTimeout(() => remove(id), config.duration))
    }
    return id 
}


export const toast = Object.assign(show, {
    success: (msg, opts) => show(msg, { ...opts, type: 'success' }),
    error: (msg, opts) => show(msg, { ...opts, type: 'error' }),
    info: (msg, opts) => show(msg, { ...opts, type: 'info' }),
    remove,
    
    setDefaults: (opts) => Object.assign(defaults, opts),
})

export function useToast() {
    return { toasts, toast, remove }
}