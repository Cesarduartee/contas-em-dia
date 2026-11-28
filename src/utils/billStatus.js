import { daysFromToday } from './dates'

export const STATUS = {
  PAID: 'paid',
  OVERDUE: 'overdue',
  TODAY: 'today',
  SOON: 'soon',
  UPCOMING: 'upcoming',
}

/** Quantidade de dias que define "vence em breve". */
export const SOON_LIMIT_DAYS = 7

function pluralizeDays(count) {
  return count === 1 ? '1 dia' : `${count} dias`
}

/**
 * Calcula a situação de uma conta em relação a hoje.
 * Retorna { type, days, label } — usado pelo selo de dias para vencer.
 */
export function getBillStatus(bill, today = new Date()) {
  if (bill.paid) return { type: STATUS.PAID, days: null, label: 'Paga' }

  const days = daysFromToday(bill.dueDate, today)
  if (days < 0) return { type: STATUS.OVERDUE, days, label: `Atrasada há ${pluralizeDays(-days)}` }
  if (days === 0) return { type: STATUS.TODAY, days, label: 'Vence hoje' }
  if (days === 1) return { type: STATUS.SOON, days, label: 'Vence amanhã' }
  if (days <= SOON_LIMIT_DAYS) return { type: STATUS.SOON, days, label: `Vence em ${pluralizeDays(days)}` }
  return { type: STATUS.UPCOMING, days, label: `Vence em ${pluralizeDays(days)}` }
}

export function isOverdue(bill, today = new Date()) {
  return getBillStatus(bill, today).type === STATUS.OVERDUE
}

export function sortByDueDate(bills) {
  return [...bills].sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.name.localeCompare(b.name))
}
