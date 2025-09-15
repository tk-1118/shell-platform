import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { applyInitialTheme } from '../lib/index'

// 应用初始主题
applyInitialTheme()

const app = createApp(App)
app.use(ElementPlus)
app.mount('#app')