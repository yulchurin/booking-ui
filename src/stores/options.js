import { defineStore } from "pinia"
import api from "@/api/axiosHttpClient.js"
import { useApplicationStore } from "@/stores/application.js"

export const useOptionsStore = defineStore("Option", {
  state: () => ({
    categories: [],
  }),
  actions: {
    getCategoryOptions() {
      const app = useApplicationStore()
      app.processing = true
      this.vendors = []
      this.meta = null
      api
        .get('/options/category')
        .then(r => {
          this.categories = r.data.data
        })
        .finally(() => { app.processing = false })
    }
  },
})
