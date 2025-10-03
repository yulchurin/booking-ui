export const weekdays = [
  { index: 1, en: 'MO', ru: 'ПН' },
  { index: 2, en: 'TU', ru: 'ВТ' },
  { index: 3, en: 'WE', ru: 'СР' },
  { index: 4, en: 'TH', ru: 'ЧТ' },
  { index: 5, en: 'FR', ru: 'ПТ' },
  { index: 6, en: 'SA', ru: 'СБ' },
  { index: 7, en: 'SU', ru: 'ВС' },
]

export function restoreFromApiResponse(array) {
  let result = []

  array.forEach(obj => {
    let f = weekdays.find(el => el.index === obj.index)
    result.push(f)
  })
  return result
}
