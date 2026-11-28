import { getBillStatus } from '../utils/billStatus'
import styles from './DueBadge.module.css'

/** Selo com os dias para vencer (ou "Paga" / "Atrasada há N dias"). */
function DueBadge({ bill }) {
  const status = getBillStatus(bill)
  return <span className={`${styles.badge} ${styles[status.type]}`}>{status.label}</span>
}

export default DueBadge
