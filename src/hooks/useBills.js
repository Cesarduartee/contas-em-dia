import { useContext, useMemo } from 'react'
import { BillsContext } from '../context/BillsContext'
import { useToday } from './useToday'
import { getBillStatus, sortByDueDate, STATUS } from '../utils/billStatus'
import { isSameMonth } from '../utils/dates'
import { sumAmounts } from '../utils/format'

/**
 * Hook customizado: expõe as contas, os estados de carregamento/erro, as ações
 * e os totais derivados (mês, atrasadas, próximas) para qualquer componente.
 */
export function useBills() {
  const context = useContext(BillsContext)
  if (!context) throw new Error('useBills deve ser usado dentro de <BillsProvider>.')

  const { bills } = context
  const today = useToday()

  const summary = useMemo(() => {
    const sorted = sortByDueDate(bills)
    const monthBills = sorted.filter((bill) => isSameMonth(bill.dueDate, today))
    const paidThisMonth = monthBills.filter((bill) => bill.paid)
    const overdue = sorted.filter((bill) => getBillStatus(bill, today).type === STATUS.OVERDUE)
    const upcoming = sorted.filter((bill) => {
      const { type } = getBillStatus(bill, today)
      return type === STATUS.TODAY || type === STATUS.SOON || type === STATUS.UPCOMING
    })

    const monthTotal = sumAmounts(monthBills)
    const paidTotal = sumAmounts(paidThisMonth)

    return {
      sorted,
      monthBills,
      overdue,
      upcoming,
      monthTotal,
      paidTotal,
      pendingTotal: monthTotal - paidTotal,
      overdueTotal: sumAmounts(overdue),
      progress: monthTotal > 0 ? Math.round((paidTotal / monthTotal) * 100) : 0,
    }
  }, [bills, today])

  const findBillById = (id) => bills.find((bill) => bill.id === id)

  return { ...context, ...summary, findBillById }
}
