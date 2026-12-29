import { createApp } from 'vue'
import './style.css'
import { router } from './routes'
// @ts-ignore: Vue SFC declarations are not configured in this project.
import App from './App.vue'

createApp(App).use(router).mount('#app')
