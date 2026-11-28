import Icon from './Icon'
import styles from './EmptyState.module.css'

/** Mensagem condicional para listas vazias ("nenhuma conta encontrada"). */
function EmptyState({ title, children, action, icon = 'wallet' }) {
  return (
    <div className={styles.empty}>
      <Icon name={icon} size={40} />
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  )
}

export default EmptyState
