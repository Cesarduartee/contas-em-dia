import { useId } from 'react'
import Button from './Button'
import Icon from './Icon'
import styles from './SearchBar.module.css'

/**
 * Campo de busca com input e botão. Componente controlado:
 * o pai guarda o texto (`value`) e reage a `onChange`; `onSubmit` é opcional.
 */
function SearchBar({ value, onChange, onSubmit, placeholder = 'Buscar...', label = 'Buscar contas', buttonText = 'Buscar' }) {
  const inputId = useId()

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(value)
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <div className={styles.inputWrapper}>
        <Icon name="search" size={18} />
        <input
          id={inputId}
          type="search"
          className={styles.input}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button type="button" className={styles.clear} onClick={() => onChange('')} aria-label="Limpar busca">
            <Icon name="close" size={14} />
          </button>
        )}
      </div>
      <Button type="submit" variant="secondary">
        {buttonText}
      </Button>
    </form>
  )
}

export default SearchBar
