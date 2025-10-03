import dayjs from "dayjs"
import dayOfYear from "dayjs/plugin/dayOfYear"
import isLeapYear from "dayjs/plugin/isLeapYear"

dayjs.extend(dayOfYear)
dayjs.extend(isLeapYear)

/**
 * Check if a given date is a day off based on a binary string map.
 *
 * @param {string|Date|dayjs.Dayjs} date - The date to check.
 * @param {string} dayOffString - A 365/366-char string representing each day of the year.
 * @returns {boolean}
 */
export function checkDayOff(date, dayOffString) {
  const d = dayjs(date)

  // Validate dayOffString length
  const expectedLength = d.isLeapYear() ? 366 : 365
  if (dayOffString.length !== expectedLength) {
    throw new Error(`Day-off string must be ${expectedLength} characters for year ${d.year()}`)
  }

  const dayIndex = d.dayOfYear() - 1 // dayOfYear is 1-based
  return dayOffString[dayIndex] === "1"
}
