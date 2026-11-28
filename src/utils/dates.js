const MONTH_FORMATTER = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })

/** Converte "AAAA-MM-DD" em Date local (sem deslocamento de fuso). */
export function parseISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Converte Date em "AAAA-MM-DD" usando a data local. */
export function toISODate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function startOfDay(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Diferença em dias inteiros entre a data ISO e hoje (negativo = no passado). */
export function daysFromToday(iso, today = new Date()) {
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.round((parseISODate(iso) - startOfDay(today)) / msPerDay)
}

export function formatDate(iso) {
  return parseISODate(iso).toLocaleDateString('pt-BR')
}

export function formatShortDate(iso) {
  return parseISODate(iso)
    .toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
    .replace('.', '')
}

export function formatMonthYear(date) {
  const text = MONTH_FORMATTER.format(date)
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function isSameMonth(iso, reference = new Date()) {
  const date = parseISODate(iso)
  return date.getFullYear() === reference.getFullYear() && date.getMonth() === reference.getMonth()
}
