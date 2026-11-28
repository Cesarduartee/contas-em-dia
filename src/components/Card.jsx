import styles from './Card.module.css'

/** Contêiner visual (superfície com borda e sombra) com título opcional. */
function Card({ title, action, children, className = '' }) {
  return (
    <section className={`${styles.card} ${className}`}>
      {(title || action) && (
        <header className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

export default Card
