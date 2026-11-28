import styles from './ProgressBar.module.css'

/** Barra de progresso (0–100) com rótulo acessível. */
function ProgressBar({ value, label }) {
  const safeValue = Math.min(100, Math.max(0, value))

  return (
    <div className={styles.wrapper}>
      <div className={styles.labels}>
        <span>{label}</span>
        <strong>{safeValue}%</strong>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeValue}
      >
        <div className={styles.fill} style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  )
}

export default ProgressBar
