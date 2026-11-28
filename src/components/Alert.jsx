import Icon from './Icon'
import styles from './Alert.module.css'

const ICONS = { success: 'success', error: 'error', warning: 'warning', info: 'info' }

/**
 * Alerta de feedback. type: success | error | warning | info.
 * `onClose` mostra o botão de fechar; `action` permite colocar um botão/link ao lado.
 */
function Alert({ type = 'info', title, children, onClose, action }) {
  const role = type === 'error' || type === 'warning' ? 'alert' : 'status'

  return (
    <div className={`${styles.alert} ${styles[type]}`} role={role}>
      <Icon name={ICONS[type]} size={22} />
      <div className={styles.body}>
        {title && <strong>{title}</strong>}
        {children && <div>{children}</div>}
      </div>
      {action}
      {onClose && (
        <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar aviso">
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  )
}

export default Alert
