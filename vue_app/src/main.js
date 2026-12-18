import './assets/styles/main.css'

import { createPinia } from 'pinia'
import router from './router/index.js'
import { createApp } from 'vue'
import App from './App.vue'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, 
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
})

createApp(App).use(VueQueryPlugin, {queryClient}).use(createPinia()).use(router).mount('#app')
