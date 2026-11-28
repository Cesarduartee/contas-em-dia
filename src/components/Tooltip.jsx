import { useId } from 'react'
import styles from './Tooltip.module.css'

/**
 * Tooltip com explicação rápida. Aparece no hover e no foco do teclado.
 * position: top | bottom.
 */
function Tooltip({ text, position = 'top', children }) {
  const id = useId()

  return (
    <span className={styles.wrapper} aria-describedby={id}>
      {children}
      <span id={id} role="tooltip" className={`${styles.tip} ${styles[position]}`}>
        {text}
      </span>
    </span>
  )
}

export default Tooltip
