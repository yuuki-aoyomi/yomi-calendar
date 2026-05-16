export function getMonthInfo(year: number, month: number) {
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate()

  return {
    firstDayOfWeek,
    lastDate
  }
}

export function createMonthDays(lastDate: number) {
  return Array.from({ length: lastDate }, (_, index) => index + 1)
}

export function createBlankDays(firstDayOfWeek: number) {
  return Array.from({ length: firstDayOfWeek })
}

export function createDateKey(year: number, month: number, day: number) {
  return `${year}-${month + 1}-${day}`
}