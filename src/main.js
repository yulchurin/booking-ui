// @ts-ignore
import router from "./router"
import App from "./App.vue"
import { createPinia } from "pinia"
import ru from 'element-plus/es/locale/lang/ru'
import en from 'element-plus/es/locale/lang/en'
import "~/styles/index.scss"
import "~/assets/common.css"

import "uno.css"
import "element-plus/theme-chalk/src/message.scss"
import "element-plus/theme-chalk/src/message-box.scss"
import 'element-plus/theme-chalk/dark/css-vars.css'

import ElementPlus from "element-plus"
import "element-plus/dist/index.css"
import { createApp } from "vue"
import i18n from './i18n'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import axiosHttpClient from "~/api/axiosHttpClient"

if (window.Telegram?.WebApp?.initData) {
  window.Telegram.WebApp.disableVerticalSwipes()
}

const locale = navigator.language

let appLocalization = en

if (locale === 'ru-Ru') {
  appLocalization = ru
}

window.httpClient = axiosHttpClient
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
const app = createApp(App)
app.use(pinia)
app.use(i18n)
window.router = router
app.use(router)

app.use(ElementPlus, {
  locale: appLocalization,
})

app.mount("#app")
