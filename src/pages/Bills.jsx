import { useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import Alert from '../components/Alert'
import BillListItem from '../components/BillListItem'
import Button from '../components/Button'
import Card from '../components/Card'
import DataBoundary from '../components/DataBoundary'
import EmptyState from '../components/EmptyState'
import PayBillModal from '../components/PayBillModal'
import SearchBar from '../components/SearchBar'
import StatCard from '../components/StatCard'
import { CATEGORIES } from '../data/categories'
import { useBills } from '../hooks/useBills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { filterBills, STATUS_FILTERS } from '../utils/filterBills'
import { formatCurrency, sumAmounts } from '../utils/format'

/** Lista de contas com busca por texto e filtros de situação/categoria guardados na URL. */
function Bills() {
  useDocumentTitle('Contas')
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { loading, error, reload, sorted } = useBills()

  const urlQuery = searchParams.get('q') ?? ''
  const status = searchParams.get('status') ?? 'todas'
  const category = searchParams.get('categoria') ?? 'todas'

  const [billToPay, setBillToPay] = useState(null)
  const [feedback, setFeedback] = useState(location.state?.message ?? null)

  const updateParam = (key, value, emptyValue = '') => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (!value || value === emptyValue) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true },
    )
  }

  const visibleBills = filterBills(sorted, { query: urlQuery, status, category })
  const hasFilters = urlQuery || status !== 'todas' || category !== 'todas'

  const clearFilters = () => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams()
        if (current.get('erro')) next.set('erro', current.get('erro'))
        return next
      },
      { replace: true },
    )
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Contas</h1>
          <p className="page-subtitle">Busque e filtre todas as suas contas.</p>
        </div>
        <Button to="/contas/nova" icon="plus">
          Nova conta
        </Button>
      </div>

      {feedback && (
        <Alert type="success" onClose={() => setFeedback(null)}>
          {feedback}
        </Alert>
      )}

      <Card>
        <div className="toolbar">
          <SearchBar value={urlQuery} onChange={(value) => updateParam('q', value)} placeholder="Nome, categoria ou observação" />
          <div className="field" style={{ margin: 0 }}>
            <label htmlFor="filtro-status">Situação</label>
            <select id="filtro-status" value={status} onChange={(event) => updateParam('status', event.target.value, 'todas')}>
              {STATUS_FILTERS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ margin: 0 }}>
            <label htmlFor="filtro-categoria">Categoria</label>
            <select id="filtro-categoria" value={category} onChange={(event) => updateParam('categoria', event.target.value, 'todas')}>
              <option value="todas">Todas as categorias</option>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <DataBoundary loading={loading} error={error} onRetry={reload} loadingText="Carregando contas...">
        <div className="grid-stats grid-stats-2">
          <StatCard label="Contas encontradas" value={visibleBills.length} icon="list" />
          <StatCard label="Soma dos valores" value={formatCurrency(sumAmounts(visibleBills))} icon="wallet" />
        </div>

        {visibleBills.length === 0 ? (
          <EmptyState
            title="Nenhuma conta encontrada"
            icon="search"
            action={hasFilters && <Button variant="secondary" onClick={clearFilters}>Limpar filtros</Button>}
          >
            {hasFilters ? 'Tente outra busca ou remova os filtros.' : 'Cadastre sua primeira conta.'}
          </EmptyState>
        ) : (
          <ul className="list">
            {visibleBills.map((bill) => (
              <BillListItem key={bill.id} bill={bill} onPay={setBillToPay} />
            ))}
          </ul>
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

export default Bills
