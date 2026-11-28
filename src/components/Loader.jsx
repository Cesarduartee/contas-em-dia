import styles from './Loader.module.css'

/** Indicador de carregamento acessível (role="status"). */
function Loader({ text = 'Carregando...' }) {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}

export default Loader
