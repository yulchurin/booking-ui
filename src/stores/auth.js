import { defineStore } from "pinia"
import api from "~/api/axiosHttpClient.js"
import { useApplicationStore } from "@/stores/application.js"
import { goToRoute } from "~/scripts/Tools.js"

export const useAuthenticationStore = defineStore("Authentication", {
  state: () => ({
    user: {
      id: null,
      name: null,
      nickname: null,
      email: null,
      phone: null,
      tg: { photo: null },
      link: null,
      city: null,
    },
  }),
  actions: {
    register(user) { this.authentication('/auth/register', user) },
    login(user) { this.authentication('/auth/login', user) },
    loginByTg(user) { this.authentication('/auth/tg', user) },
    logout() { api.post('/auth/logout').then(r => { this.flush() }) },
    store() {
      const app = useApplicationStore()
      app.processing = true
      api
        .post('/auth/user', {
          name: this.user.name,
          nickname: this.user.nickname,
          email: this.user.email,
          phone: this.user.phone,
        })
        .then(r => {
          Object.assign(this.user, r.data.data)
        })
        .finally(() => {
          app.processing = false
        })
    },
    logoutAll() { api.post('/auth/logout-all').then(r => { this.flush() }) },
    flush() { localStorage.removeItem('Authentication') },
    authWebApp() {
      const app = useApplicationStore()
      app.processing = true
      api
        .get('/setup/user')
        .then(r => {
          Object.assign(this.user, r.data.data)
        })
        .finally(() => {
          app.processing = false
        })
    },
    authentication(path, user) {
      const app = useApplicationStore()
      app.processing = true
      api
        .post(path, user)
        .then(r => {
          Object.assign(this.user, r.data.data)
          goToRoute('/user')
        })
        .finally(() => {
          app.processing = false
        })
    }
  },
  persist: true
})
