import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Alert from '../components/Alert'
import BillListItem from '../components/BillListItem'
import Button from '../components/Button'
import Card from '../components/Card'
import DataBoundary from '../components/DataBoundary'
import EmptyState from '../components/EmptyState'
import PayBillModal from '../components/PayBillModal'
import ProgressBar from '../components/ProgressBar'
import SearchBar from '../components/SearchBar'
import StatCard from '../components/StatCard'
import { useBills } from '../hooks/useBills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useToday } from '../hooks/useToday'
import { formatMonthYear } from '../utils/dates'
import { formatCurrency } from '../utils/format'

const LIST_LIMIT = 5

/** Painel inicial: totais do mês, progresso, atrasadas e próximos vencimentos. */
function Home() {
  useDocumentTitle('Início')
  const navigate = useNavigate()
  const today = useToday()
  const {
    loading, error, reload, bills, overdue, upcoming,
    monthTotal, paidTotal, pendingTotal, overdueTotal, progress,
  } = useBills()

  const [query, setQuery] = useState('')
  const [billToPay, setBillToPay] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const goToSearch = (text) => {
    const search = text.trim() ? `?q=${encodeURIComponent(text.trim())}` : ''
    navigate(`/contas${search}`)
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Olá! Suas contas de {formatMonthYear(today)}</h1>
          <p className="page-subtitle">Veja o que já foi pago, o que vence em breve e o que está atrasado.</p>
        </div>
        <Button to="/contas/nova" icon="plus">
          Nova conta
        </Button>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={goToSearch}
        placeholder="Buscar uma conta (ex.: energia, aluguel)"
        buttonText="Buscar"
      />

      {feedback && (
        <Alert type="success" onClose={() => setFeedback(null)}>
          {feedback}
        </Alert>
      )}

      <DataBoundary loading={loading} error={error} onRetry={reload} loadingText="Carregando suas contas...">
        {bills.length === 0 ? (
          <EmptyState
            title="Você ainda não tem contas cadastradas"
            action={<Button to="/contas/nova" icon="plus">Cadastrar primeira conta</Button>}
          >
            Cadastre suas contas para acompanhar vencimentos e atrasos.
          </EmptyState>
        ) : (
          <>
            {overdue.length > 0 && (
              <Alert
                type="warning"
                title={`Você tem ${overdue.length} ${overdue.length === 1 ? 'conta atrasada' : 'contas atrasadas'}`}
                action={<Button to="/contas?status=atrasadas" size="sm" variant="secondary">Ver atrasadas</Button>}
              >
                Total em atraso: {formatCurrency(overdueTotal)}. Pague o quanto antes para evitar juros.
              </Alert>
            )}

            <div className="grid-stats">
              <StatCard label="Total do mês" value={formatCurrency(monthTotal)} icon="wallet" helper="Contas com vencimento no mês" />
              <StatCard label="Já pago" value={formatCurrency(paidTotal)} icon="success" tone="success" />
              <StatCard label="A pagar no mês" value={formatCurrency(pendingTotal)} icon="calendar" tone="warning" />
              <StatCard label="Em atraso" value={formatCurrency(overdueTotal)} icon="warning" tone="danger" helper={`${overdue.length} conta(s)`} />
            </div>

            <Card>
              <ProgressBar value={progress} label="Progresso de pagamentos do mês" />
            </Card>

            <div className="grid-two">
              <Card title="Atrasadas" action={<Link to="/contas?status=atrasadas">Ver todas</Link>}>
                {overdue.length === 0 ? (
                  <p className="page-subtitle">Nenhuma conta atrasada. Parabéns! 🎉</p>
                ) : (
                  <ul className="list">
                    {overdue.slice(0, LIST_LIMIT).map((bill) => (
                      <BillListItem key={bill.id} bill={bill} onPay={setBillToPay} />
                    ))}
                  </ul>
                )}
              </Card>

              <Card title="Próximos vencimentos" action={<Link to="/calendario">Abrir calendário</Link>}>
                {upcoming.length === 0 ? (
                  <p className="page-subtitle">Nenhum vencimento à vista.</p>
                ) : (
                  <ul className="list">
                    {upcoming.slice(0, LIST_LIMIT).map((bill) => (
                      <BillListItem key={bill.id} bill={bill} onPay={setBillToPay} />
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          </>
        )}
      </DataBoundary>

      <PayBillModal
        bill={billToPay}
        onClose={() => setBillToPay(null)}
        onPaid={(bill) => setFeedback(`"${bill.name}" foi marcada como paga.`)}
      />
    </div>
  )
}

export default Home
