import axios from "axios"
import { ElNotification } from "element-plus"
import { goToRoute } from "~/scripts/Tools.js"
import { useAuthenticationStore } from "~/stores/auth.js"

const locale = navigator.language.substring(0, 2)
const initRawTelegramData = window.Telegram?.WebApp?.initData

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    locale: locale,
    "Content-type": "application/json",
    Accept: "application/json",
    "TZ-Offset": new Date().getTimezoneOffset() / 60,
    TimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  }
})

if (! window.Telegram?.WebApp?.initData) {
  api.defaults.withCredentials = true
}

api.interceptors.request.use(function (config) {
  if (initRawTelegramData) {
    config.headers.Authorization = initRawTelegramData
  }

  return config
}, function (error) {
  return Promise.reject(error)
})

api.interceptors.response.use(
  response => response,
  error => {
    if (error.status === 422) {
      ElNotification.warning(error?.response?.data?.errors?.[0] ?? error?.response?.data?.message ?? 'unhandled 422')
    }

    if (error.status === 401) {
      ElNotification.warning(error?.response?.data?.errors?.[0] ?? error?.response?.data?.message ?? 'Unauthenticated')
      const auth = useAuthenticationStore()
      auth.flush()
      goToRoute('/')
    }

    if (error.status !== 422 && error.status !== 401) {
      ElNotification.error(error?.response?.data?.errors?.[0] ?? error?.response?.data?.message ?? 'unhandled error')
    }

    return Promise.reject(error)
  }
)

export default api
