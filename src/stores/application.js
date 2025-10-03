import { defineStore } from "pinia"
import api from "~/api/axiosHttpClient.js"
import {goToRoute} from "~/scripts/Tools.js"

export const useApplicationStore = defineStore("Application", {
  state: () => ({
    processing: false,
    settings: null,
    city: null,
    cities: [],
    vendor: null,
    vendors: [],
    services: [],
    grouped: [],
    meta: null,
    startUpVendorLink: '',
    showMenu: true,
    dark: false,
  }),
  actions: {
    setUpApplication() {
      this.processing = true
      api
        .get('/options/city')
        .then(r => {
          this.cities = r.data.data
        })
        .finally(() => {
          this.processing = false
        })
    },
    getServicesByVendor(id) {
      this.processing = true
      this.vendor = null
      api
        .get(`/options/services/vendor/${id}`)
        .then(r => {
          this.groupServices(r)
        })
        .finally(() => { this.processing = false })
    },
    getServicesByLink(link) {
      this.processing = true
      this.vendor = null
      api
        .get(`options/link/${link}`)
        .then(r => {
          this.groupServices(r)
        })
        .catch(e => {
          goToRoute('/')
        })
        .finally(() => { this.processing = false })
    },

    getServicesOfVendorByServiceId(id) {
      this.processing = true
      this.vendor = null
      api
        .get(`/options/services/vendor/sid/${id}`)
        .then(r => {
          this.groupServices(r)
        })
        .catch(e => {
          goToRoute('/')
        })
        .finally(() => { this.processing = false })
    },
    getVendorsByLocation(location) {
      this.processing = true
      this.vendor = null
      api
        .post('/options/vendors/nearby', location)
        .then(r => {
          this.vendors = r.data.data
          this.meta = r.data.meta
        })
        .finally(() => {
          this.processing = false
        })
    },
    getVendorsByCity() {
      this.processing = true
      this.vendor = null
      this.vendors = []
      this.meta = null
      api
        .post('/options/vendors/city', { city: this.city })
        .then(r => {
          this.vendors = r.data.data
          this.meta = r.data.meta
        })
        .finally(() => { this.processing = false })
    },

    groupServices(response) {
      this.services = response.data.data
      this.meta = response.data.meta
      this.vendor = this.services.find(item => item.user.id === response.data.data[0]?.user?.id)?.user

      this.grouped = this.services
        .filter(item => item.user.id === this.vendor.id)
        .reduce((acc, item) => {
          const categoryId = item.category.id
          if (! acc[categoryId]) {
            acc[categoryId] = {
              id: categoryId,
              name: item.category.name,
              sort: item.category.sort,
              code: item.category.code,
              services: [],
            }
          }

          acc[categoryId].services.push(item)

          return acc
        }, {})
    }
  },
})
