import { defineStore } from "pinia"

export const useFavoritesStore = defineStore("Favorites", {
  state: () => ({
    favorites: [],
    appointments: [],
  }),
  actions: {
    add(link) {
      if (! this.favorites.some(item => item === link)) {
        this.favorites.push(link)
      }
    },
    addAppointment(appointment) {
      if (! this.appointments.some(item => item === appointment.id)) {
        this.appointments.push(appointment)
      }
    }
  },
  persist: true
})
