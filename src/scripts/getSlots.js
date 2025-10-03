import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import isoWeek from 'dayjs/plugin/isoWeek'
import isLeapYear from 'dayjs/plugin/isLeapYear'
import dayOfYear from 'dayjs/plugin/dayOfYear'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(isBetween)
dayjs.extend(customParseFormat)
dayjs.extend(isoWeek)
dayjs.extend(isLeapYear)
dayjs.extend(dayOfYear)
dayjs.extend(utc)
dayjs.extend(timezone)

function checkNotInCoffeeBreakBounds(schedule, slotStart, slotEnd) {
  if (!schedule.breakStart || !schedule.breakEnd) return true

  const [bStartHour, bStartMin] = schedule.breakStart.split(':').map(Number)
  const [bEndHour, bEndMin] = schedule.breakEnd.split(':').map(Number)

  const breakStart = slotStart.clone().hour(bStartHour).minute(bStartMin)
  const breakEnd = slotStart.clone().hour(bEndHour).minute(bEndMin)

  return !(slotStart.isBefore(breakEnd) && slotEnd.isAfter(breakStart))
}

function checkDayOff(date, dayOffString) {
  const dayOfYearIndex = date.dayOfYear() - 1
  const expectedLength = date.isLeapYear() ? 366 : 365
  if (dayOffString.length !== expectedLength) return false
  return dayOffString[dayOfYearIndex] === '1'
}

export function getAvailableSlots(duration, date, schedule, daysOff = '') {
  if (!schedule) {
    return []
  }

  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone
  const parsedDate = dayjs.tz(date, userTz).startOf('day')

  const today = dayjs().startOf('day')
  if (parsedDate.isBefore(today)) {
    return [] // Return empty array if date is before today
  }

  const inRange = parsedDate.isSameOrAfter(dayjs(schedule.startDate)) &&
    parsedDate.isSameOrBefore(dayjs(schedule.endDate))
  if (!inRange) return []

  const dayIndex = parsedDate.isoWeekday()
  const allowedDays = schedule.daysOfWeek.map(d => d.index)
  if (!allowedDays.includes(dayIndex)) return []

  if (schedule.excludeDaysOff && checkDayOff(parsedDate, daysOff)) return []

  const hasException = (schedule.exceptions || []).some(exc => {
    const excStart = dayjs.tz(`${exc.startDate} ${exc.startTime}`, 'YYYY-MM-DD HH:mm', userTz)
    const excEnd = dayjs.tz(`${exc.endDate} ${exc.endTime}`, 'YYYY-MM-DD HH:mm', userTz)
    const slotStart = parsedDate.clone().startOf('day')
    const slotEnd = parsedDate.clone().endOf('day')
    return slotStart.isBefore(excEnd) && slotEnd.isAfter(excStart)
  })
  if (hasException) return []

  const availableSlots = []

  const [startHour, startMin] = schedule.startTime.split(':').map(Number)
  const [endHour, endMin] = schedule.endTime.split(':').map(Number)

  let slot = parsedDate.clone().hour(startHour).minute(startMin)
  const dayEnd = parsedDate.clone().hour(endHour).minute(endMin)

  const appointments = (schedule.appointments || [])
    .filter(app => app.date === parsedDate.format('YYYY-MM-DD'))
    .map(app => ({
      start: parsedDate.clone().hour(...app.start.split(':').map(Number)),
      end: parsedDate.clone().hour(...app.end.split(':').map(Number))
    }))

  while (slot.clone().add(duration, 'minute').isSameOrBefore(dayEnd)) {
    const slotStart = slot.clone()
    const slotEnd = slotStart.clone().add(duration, 'minute')

    const conflict = appointments.some(app =>
      slotStart.isBefore(app.end) && slotEnd.isAfter(app.start)
    )

    const inBreak = !checkNotInCoffeeBreakBounds(schedule, slotStart, slotEnd)

    if (!conflict && !inBreak && slotStart.isSameOrAfter(dayjs())) {
      availableSlots.push(slotStart.format())
    }

    slot = slot.add(schedule.quant ?? 30, 'minute') // this is safe to mutate after the check
  }

  return availableSlots
}

export function findScheduleForDate(schedules, date) {
  const selected = dayjs(date)

  return schedules.find(schedule => {
    const start = dayjs(schedule.startDate)
    const end = dayjs(schedule.endDate)
    return selected.isSameOrAfter(start, 'day') && selected.isSameOrBefore(end, 'day')
  })
}

export function hasSlots(date, schedule, daysOff = '') {
  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone
  const parsedDate = dayjs.tz(date, userTz).startOf('day')

  const today = dayjs().startOf('day')
  if (parsedDate.isBefore(today)) {
    return false // Return empty array if date is before today
  }

  const inRange = parsedDate.isSameOrAfter(dayjs(schedule.startDate)) && parsedDate.isSameOrBefore(dayjs(schedule.endDate))
  if (!inRange) {
    return false
  }

  const dayIndex = parsedDate.isoWeekday()
  const allowedDays = schedule.daysOfWeek.map(d => d.index)

  if (!allowedDays.includes(dayIndex)) {
    return false
  }

  if (schedule.excludeDaysOff && checkDayOff(parsedDate, daysOff)) {
    return false
  }

  return true
}

