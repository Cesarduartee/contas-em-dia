import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './NotFound.module.css'

/** Rota curinga (*): exibida quando a URL não existe. */
function NotFound() {
  useDocumentTitle('Página não encontrada')
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <div className="page">
      <Card>
        <div className={styles.content}>
          <span className={styles.code} aria-hidden="true">404</span>
          <h1>Página não encontrada</h1>
          <p className="page-subtitle">
            O endereço <code>{pathname}</code> não existe no Contas em Dia.
          </p>
          <div className="actions-row">
            <Button to="/" icon="home">Ir para o início</Button>
            <Button variant="secondary" onClick={() => navigate(-1)}>Voltar</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default NotFound
