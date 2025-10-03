export const Status = Object.freeze({
  PENDING: 'pending', // booked by client but not confirmed
  CONFIRMED: 'confirmed', // booked, confirmed by vendor
  CANCELLED: 'cancelled', // cancelled by client
  COMPLETED: 'completed', // completed, all ok
  DECLINED: 'declined', // declined by vendor
  MISSED: 'missed', // client didnt come
})
