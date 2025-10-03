import { defineStore } from "pinia"
import { useApplicationStore } from "@/stores/application.js"
import api from "@/api/axiosHttpClient.js"

// MY SERVICES

const app = useApplicationStore()

export const useVendorStore = defineStore("Vendor", {
  state: () => ({
    services: [],
    meta: null,
  }),
  actions: {
    getServices() {
      app.processing = true
      this.services = []
      this.meta = null
      api
        .get('/vendor/services')
        .then(r => {
          this.services = r.data.data
          this.meta = r.data.meta
        })
        .finally(() => { app.processing = false })
    }
  },
})
