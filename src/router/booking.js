export const bookingRoutes = [
  {
    meta: { title: "Book An Appointment" },
    path: "/book/:service",
    name: "book-an-appointment",
    component: () => import("~/views/Appointments/Book.vue"),
  },
  {
    meta: { title: "List Of Appointments" }, // someone booked my service
    path: "/appointments",
    name: "appointments-list",
    component: () => import("~/views/Appointments/AppointmentList.vue"),
  },
  {
    meta: { title: "List Of Bookings" }, // I booked as client
    path: "/bookings",
    name: "bookings-list",
    component: () => import("~/views/Appointments/BookingList.vue"),
  },
  {
    meta: { title: "Show Appointment" },
    path: "/appointments/:id",
    name: "appointments-read",
    component: () => import("~/views/Appointments/Read.vue"),
  },
]
