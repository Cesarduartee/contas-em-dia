import Button from './Button'
import DueBadge from './DueBadge'
import Tooltip from './Tooltip'
import { getBillStatus, STATUS } from '../utils/billStatus'
import { formatCurrency } from '../utils/format'
import { formatDate } from '../utils/dates'
import styles from './BillListItem.module.css'

/**
 * Linha reutilizável de conta. Contas atrasadas recebem destaque visual.
 * `onPay` (opcional) mostra o botão rápido "marcar como paga".
 */
function BillListItem({ bill, onPay }) {
  const status = getBillStatus(bill)
  const overdueClass = status.type === STATUS.OVERDUE ? styles.overdue : ''
  const paidClass = bill.paid ? styles.paid : ''

  return (
    <li className={`${styles.item} ${overdueClass} ${paidClass}`}>
      <div className={styles.info}>
        <strong className={styles.name}>{bill.name}</strong>
        <span className={styles.meta}>
          {bill.category} · {bill.paid ? `paga em ${formatDate(bill.paidAt)}` : `vence em ${formatDate(bill.dueDate)}`}
        </span>
      </div>

      <div className={styles.values}>
        <strong>{formatCurrency(bill.amount)}</strong>
        <DueBadge bill={bill} />
      </div>

      <div className={styles.actions}>
        <Tooltip text="Ver detalhes">
          <Button to={`/contas/${bill.id}`} variant="ghost" size="icon" icon="eye" aria-label={`Ver detalhes de ${bill.name}`} />
        </Tooltip>
        {onPay && !bill.paid && (
          <Tooltip text="Marcar como paga">
            <Button
              variant="ghost"
              size="icon"
              icon="check"
              aria-label={`Marcar ${bill.name} como paga`}
              onClick={() => onPay(bill)}
            />
          </Tooltip>
        )}
      </div>
    </li>
  )
}

export default BillListItem
