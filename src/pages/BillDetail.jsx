import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Alert from '../components/Alert'
import Button from '../components/Button'
import Card from '../components/Card'
import ConfirmModal from '../components/ConfirmModal'
import DataBoundary from '../components/DataBoundary'
import DueBadge from '../components/DueBadge'
import EmptyState from '../components/EmptyState'
import PayBillModal from '../components/PayBillModal'
import Tooltip from '../components/Tooltip'
import { useBills } from '../hooks/useBills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate } from '../utils/dates'
import { formatCurrency } from '../utils/format'
import styles from './BillDetail.module.css'

/** Detalhe de uma conta (/contas/:id): pagar e excluir com confirmação. */
function BillDetail() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { loading, error, reload, findBillById, deleteBill } = useBills()

  const bill = findBillById(id)
  useDocumentTitle(bill ? bill.name : 'Conta')

  const [payTarget, setPayTarget] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [feedback, setFeedback] = useState(location.state?.message ?? null)
  const [actionError, setActionError] = useState(null)

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteBill(bill.id)
      navigate('/contas', { state: { message: `"${bill.name}" foi excluída.` } })
    } catch {
      setActionError('Não foi possível excluir a conta. Tente novamente.')
      setConfirmDelete(false)
      setDeleting(false)
    }
  }

  return (
    <div className="page">
      <DataBoundary loading={loading} error={error} onRetry={reload} loadingText="Carregando conta...">
        {!bill ? (
          <EmptyState
            title="Conta não encontrada"
            icon="search"
            action={<Button to="/contas" variant="secondary">Voltar para as contas</Button>}
          >
            Ela pode ter sido excluída ou o endereço está incorreto.
          </EmptyState>
        ) : (
          <>
            <div className="page-header">
              <div>
                <h1>{bill.name}</h1>
                <p className="page-subtitle">{bill.category}</p>
              </div>
              <DueBadge bill={bill} />
            </div>

            {feedback && <Alert type="success" onClose={() => setFeedback(null)}>{feedback}</Alert>}
            {actionError && <Alert type="error" onClose={() => setActionError(null)}>{actionError}</Alert>}

            <Card title="Informações">
              <dl className={styles.details}>
                <div><dt>Valor</dt><dd className={styles.amount}>{formatCurrency(bill.amount)}</dd></div>
                <div><dt>Vencimento</dt><dd>{formatDate(bill.dueDate)}</dd></div>
                <div><dt>Situação</dt><dd>{bill.paid ? `Paga em ${formatDate(bill.paidAt)}` : 'Pendente'}</dd></div>
                <div><dt>Recorrente</dt><dd>{bill.recurring ? 'Sim, todo mês' : 'Não'}</dd></div>
                <div className={styles.wide}><dt>Observações</dt><dd>{bill.notes || 'Sem observações.'}</dd></div>
              </dl>
            </Card>

            <div className="actions-row">
              {!bill.paid && (
                <Tooltip text="Registra o pagamento com a data de hoje">
                  <Button icon="check" onClick={() => setPayTarget(bill)}>Marcar como paga</Button>
                </Tooltip>
              )}
              <Button variant="danger" icon="trash" onClick={() => setConfirmDelete(true)}>Excluir conta</Button>
              <Button variant="ghost" onClick={() => navigate(-1)}>Voltar</Button>
            </div>
          </>
        )}
      </DataBoundary>

      <PayBillModal
        bill={payTarget}
        onClose={() => setPayTarget(null)}
        onPaid={(paid) => setFeedback(`"${paid.name}" foi marcada como paga.`)}
      />

      <ConfirmModal
        open={confirmDelete}
        title="Excluir esta conta?"
        message="A conta será removida da sua lista. Você pode restaurar os dados de exemplo na página Sobre."
        confirmText="Sim, excluir"
        variant="danger"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  )
}

export default BillDetail
