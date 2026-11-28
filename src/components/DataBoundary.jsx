import Alert from './Alert'
import Button from './Button'
import Loader from './Loader'

/**
 * Trata os três estados de uma requisição: carregando, erro e sucesso.
 * Só renderiza `children` quando os dados estão prontos.
 */
function DataBoundary({ loading, error, onRetry, loadingText, children }) {
  if (loading) return <Loader text={loadingText} />

  if (error) {
    return (
      <Alert
        type="error"
        title="Erro ao carregar dados"
        action={
          <Button size="sm" variant="secondary" icon="list" onClick={onRetry}>
            Tentar novamente
          </Button>
        }
      >
        {error} Verifique sua conexão e tente de novo.
      </Alert>
    )
  }

  return children
}

export default DataBoundary
