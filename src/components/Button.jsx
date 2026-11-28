import { Link } from 'react-router-dom'
import Icon from './Icon'
import styles from './Button.module.css'

/**
 * Botão com estilo próprio e animações (hover, clique e carregamento).
 * Se receber `to`, renderiza um <Link> com a mesma aparência.
 * Props: variant (primary | secondary | danger | ghost), size (md | sm | icon),
 * icon, loading, to.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  to,
  type = 'button',
  disabled = false,
  className = '',
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], loading ? styles.loading : '', className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : icon && <Icon name={icon} size={18} />}
      {children && <span>{children}</span>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {content}
    </button>
  )
}

export default Button
