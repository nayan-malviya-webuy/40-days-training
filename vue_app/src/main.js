import './assets/styles/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

import { createPinia } from 'pinia'
import router from './router/index.js'
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).use(createPinia()).use(router).mount('#app')
