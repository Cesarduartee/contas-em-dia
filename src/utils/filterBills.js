import { getBillStatus, STATUS } from './billStatus'

export const STATUS_FILTERS = [
  { value: 'todas', label: 'Todas' },
  { value: 'pendentes', label: 'Pendentes' },
  { value: 'atrasadas', label: 'Atrasadas' },
  { value: 'proximas', label: 'Vencem em até 7 dias' },
  { value: 'pagas', label: 'Pagas' },
]

/** Remove acentos e caixa para que "agua" encontre "Água". */
function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function matchesStatus(bill, statusFilter) {
  const { type } = getBillStatus(bill)
  switch (statusFilter) {
    case 'pendentes':
      return !bill.paid
    case 'atrasadas':
      return type === STATUS.OVERDUE
    case 'proximas':
      return type === STATUS.TODAY || type === STATUS.SOON
    case 'pagas':
      return bill.paid
    default:
      return true
  }
}

/** Aplica busca por texto + filtros de situação e categoria. */
export function filterBills(bills, { query = '', status = 'todas', category = 'todas' }) {
  const normalizedQuery = normalize(query.trim())

  return bills.filter((bill) => {
    const matchesQuery =
      !normalizedQuery || normalize(`${bill.name} ${bill.category} ${bill.notes}`).includes(normalizedQuery)
    const matchesCategory = category === 'todas' || bill.category === category
    return matchesQuery && matchesCategory && matchesStatus(bill, status)
  })
}
