import { useState } from 'react'
import BillListItem from '../components/BillListItem'
import Button from '../components/Button'
import Card from '../components/Card'
import DataBoundary from '../components/DataBoundary'
import EmptyState from '../components/EmptyState'
import PayBillModal from '../components/PayBillModal'
import ProgressBar from '../components/ProgressBar'
import StatCard from '../components/StatCard'
import Tooltip from '../components/Tooltip'
import { useBills } from '../hooks/useBills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useToday } from '../hooks/useToday'
import { getBillStatus } from '../utils/billStatus'
import { formatDate, formatMonthYear, isSameMonth, toISODate } from '../utils/dates'
import { formatCurrency, sumAmounts } from '../utils/format'
import styles from './Calendar.module.css'

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

/** Calendário mensal de vencimentos (elemento original do projeto). */
function Calendar() {
  useDocumentTitle('Calendário')
  const { loading, error, reload, bills } = useBills()

  const today = useToday()
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDay, setSelectedDay] = useState(toISODate(today))
  const [billToPay, setBillToPay] = useState(null)

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leadingBlanks = new Date(year, month, 1).getDay()

  const monthBills = bills.filter((bill) => isSameMonth(bill.dueDate, viewDate))
  const paidTotal = sumAmounts(monthBills.filter((bill) => bill.paid))
  const monthTotal = sumAmounts(monthBills)
  const progress = monthTotal > 0 ? Math.round((paidTotal / monthTotal) * 100) : 0

  const billsOfDay = (iso) => bills.filter((bill) => bill.dueDate === iso)
  const selectedBills = billsOfDay(selectedDay)

  const changeMonth = (step) => setViewDate(new Date(year, month + step, 1))

  const cells = []
  for (let i = 0; i < leadingBlanks; i += 1) cells.push(<div key={`blank-${i}`} aria-hidden="true" />)
  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = toISODate(new Date(year, month, day))
    const dayBills = billsOfDay(iso)
    const isToday = iso === toISODate(today)
    const isSelected = iso === selectedDay

    cells.push(
      <button
        key={iso}
        type="button"
        className={`${styles.day} ${isToday ? styles.current : ''} ${isSelected ? styles.selected : ''}`}
        onClick={() => setSelectedDay(iso)}
        aria-pressed={isSelected}
        aria-label={`Dia ${day}${dayBills.length ? `, ${dayBills.length} conta(s)` : ', sem contas'}`}
      >
        <span className={styles.number}>{day}</span>
        <span className={styles.dots}>
          {dayBills.slice(0, 3).map((bill) => (
            <span key={bill.id} className={`${styles.dot} ${styles[getBillStatus(bill).type]}`} />
          ))}
        </span>
      </button>,
    )
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Calendário de vencimentos</h1>
          <p className="page-subtitle">Veja de relance quais dias concentram contas a pagar.</p>
        </div>
      </div>

      <DataBoundary loading={loading} error={error} onRetry={reload} loadingText="Montando o calendário...">
        <div className="grid-stats grid-stats-3">
          <StatCard label="Contas no mês" value={monthBills.length} icon="list" />
          <StatCard label="Total do mês" value={formatCurrency(monthTotal)} icon="wallet" />
          <StatCard label="Já pago" value={formatCurrency(paidTotal)} icon="success" tone="success" />
        </div>

        <Card>
          <div className={styles.nav}>
            <Tooltip text="Mês anterior" position="bottom">
              <Button variant="ghost" size="icon" icon="left" aria-label="Mês anterior" onClick={() => changeMonth(-1)} />
            </Tooltip>
            <h2 className={styles.month}>{formatMonthYear(viewDate)}</h2>
            <Tooltip text="Próximo mês" position="bottom">
              <Button variant="ghost" size="icon" icon="right" aria-label="Próximo mês" onClick={() => changeMonth(1)} />
            </Tooltip>
          </div>

          <div className={styles.weekdays} aria-hidden="true">
            {WEEKDAYS.map((weekday) => <span key={weekday}>{weekday}</span>)}
          </div>
          <div className={styles.grid}>{cells}</div>

          <ul className={styles.legend} aria-label="Legenda">
            <li><span className={`${styles.dot} ${styles.overdue}`} /> Atrasada</li>
            <li><span className={`${styles.dot} ${styles.soon}`} /> Vence em breve</li>
            <li><span className={`${styles.dot} ${styles.upcoming}`} /> Em dia</li>
            <li><span className={`${styles.dot} ${styles.paid}`} /> Paga</li>
          </ul>

          <ProgressBar value={progress} label={`Pagamentos de ${formatMonthYear(viewDate)}`} />
        </Card>

        <Card title={`Vencimentos em ${formatDate(selectedDay)}`}>
          {selectedBills.length === 0 ? (
            <EmptyState title="Nenhuma conta neste dia" icon="calendar">
              Selecione outro dia no calendário.
            </EmptyState>
          ) : (
            <ul className="list">
              {selectedBills.map((bill) => (
                <BillListItem key={bill.id} bill={bill} onPay={setBillToPay} />
              ))}
            </ul>
          )}
        </Card>
      </DataBoundary>

      <PayBillModal bill={billToPay} onClose={() => setBillToPay(null)} />
    </div>
  )
}

export default Calendar
