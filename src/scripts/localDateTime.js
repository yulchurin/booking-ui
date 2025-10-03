export const localDateTimeOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}

export const dateOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'short',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}
export const dateLongOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}
export const timeOptions = {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}
export const dateShortOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}

export const dateMonthLongOptions = {
  month: 'long',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}
export const monthShortOptions = {
  month: 'short',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}

export const dateOnlyShortOptions = {
  day: 'numeric',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}

export const dayOfWeekOnlyShortOptions = {
  weekday: 'short',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
}
