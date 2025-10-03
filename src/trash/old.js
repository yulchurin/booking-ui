export function getServicesByLocation() {
  if ("geolocation" in navigator) {
    this.processing = true
    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.location.latitude = position.coords.latitude
        this.location.longitude = position.coords.longitude

        api
          .post('/options/nearby', this.location)
          .then(r => {
            this.services = r.data.data
            this.meta = r.data.meta
          })
          .finally(() => { this.processing = false })
      },
      (error) => {
        this.processing = false
      }
    )
  } else {
    ElNotification({
      title: 'Warning',
      message: "Geolocation is not supported by your browser.",
      type: 'error',
    })
  }
}
export function getServicesByCity() {
  this.processing = true
  api
    .post('/options/services', { city: this.city })
    .then(r => {
      this.services = r.data.data
      this.meta = r.data.meta
    })
    .finally(() => { this.processing = false })
}
