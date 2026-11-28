import Icon from './Icon'
import styles from './StatCard.module.css'

/** Card de indicador (número em destaque). tone: neutral | success | danger | warning. */
function StatCard({ label, value, helper, icon, tone = 'neutral' }) {
  return (
    <div className={`${styles.stat} ${styles[tone]}`}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {icon && <Icon name={icon} size={18} />}
      </div>
      <strong className={styles.value}>{value}</strong>
      {helper && <span className={styles.helper}>{helper}</span>}
    </div>
  )
}

export default StatCard
