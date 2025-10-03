import { defineStore } from "pinia"
import api from "@/api/axiosHttpClient.js"
import { useApplicationStore } from "@/stores/application.js"

export const useEnrollmentStore = defineStore("Enrollment", {
  state: () => ({
    step: 1,
    location: {
      address: null,
      latitude: null,
      longitude: null,
    },
    service: {
      category: null,
      price: null,
      name: null,
      description: null,
      duration: null,
    },
    schedule: {
      startDate: null,
      endDate: null,
      startTime: "10:00",
      endTime: "19:00",
      quant: 30,
      daysOfWeek: [],
      autoConfirm: false,
      excludeDaysOff: false,
      description: null,
      breakStart: null,
      breakEnd: null,
      declineAffected: false,
    }
  }),
  actions: {
    previous() {
      this.step--
    },
    next() {
      this.step++
    }
  },
  persist: true,
})
