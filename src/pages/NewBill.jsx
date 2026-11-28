import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '../components/Alert'
import Button from '../components/Button'
import Card from '../components/Card'
import { CATEGORIES } from '../data/categories'
import { useBills } from '../hooks/useBills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { toISODate } from '../utils/dates'

const NOTES_LIMIT = 120
const REDIRECT_DELAY_MS = 1500

const INITIAL_VALUES = {
  name: '',
  amount: '',
  dueDate: toISODate(new Date()),
  category: '',
  recurring: false,
  notes: '',
}

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 3) errors.name = 'Informe um nome com pelo menos 3 letras.'
  if (!values.amount || Number(values.amount) <= 0) errors.amount = 'Informe um valor maior que zero.'
  if (!values.dueDate) errors.dueDate = 'Escolha a data de vencimento.'
  if (!values.category) errors.category = 'Selecione uma categoria.'
  if (values.notes.length > NOTES_LIMIT) errors.notes = `Use no máximo ${NOTES_LIMIT} caracteres.`
  return errors
}

/** Formulário de cadastro (/contas/nova) com validação, alerta de sucesso e redirecionamento. */
function NewBill() {
  useDocumentTitle('Nova conta')
  const navigate = useNavigate()
  const { addBill } = useBills()

  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const redirectTimer = useRef(null)

  const errors = validate(values)
  const showError = (field) => touched[field] && errors[field]

  // Cancela o redirecionamento agendado se a pessoa sair da página antes.
  useEffect(() => () => clearTimeout(redirectTimer.current), [])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleBlur = (event) => setTouched((current) => ({ ...current, [event.target.name]: true }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError(null)

    if (Object.keys(errors).length > 0) {
      setTouched({ name: true, amount: true, dueDate: true, category: true, notes: true })
      return
    }

    setSubmitting(true)
    try {
      const created = await addBill(values)
      setSuccess(true)
      redirectTimer.current = setTimeout(() => {
        navigate(`/contas/${created.id}`, { state: { message: 'Conta cadastrada com sucesso!' } })
      }, REDIRECT_DELAY_MS)
    } catch (error) {
      setSubmitError(error.message)
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Nova conta</h1>
          <p className="page-subtitle">Cadastre uma conta a pagar para acompanhar o vencimento.</p>
        </div>
      </div>

      {success && (
        <Alert type="success" title="Conta cadastrada com sucesso!">
          Redirecionando para os detalhes da conta...
        </Alert>
      )}
      {submitError && (
        <Alert type="error" title="Não foi possível salvar" onClose={() => setSubmitError(null)}>
          {submitError}
        </Alert>
      )}

      <Card>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Nome da conta *</label>
            <input
              id="name" name="name" type="text" value={values.name}
              onChange={handleChange} onBlur={handleBlur} placeholder="Ex.: Energia elétrica"
              aria-invalid={Boolean(showError('name'))} aria-describedby="name-error" disabled={submitting}
            />
            {showError('name') && <p id="name-error" className="field-error">{errors.name}</p>}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="amount">Valor (R$) *</label>
              <input
                id="amount" name="amount" type="number" step="0.01" min="0" inputMode="decimal"
                value={values.amount} onChange={handleChange} onBlur={handleBlur} placeholder="0,00"
                aria-invalid={Boolean(showError('amount'))} aria-describedby="amount-error" disabled={submitting}
              />
              {showError('amount') && <p id="amount-error" className="field-error">{errors.amount}</p>}
            </div>

            <div className="field">
              <label htmlFor="dueDate">Vencimento *</label>
              <input
                id="dueDate" name="dueDate" type="date" value={values.dueDate}
                onChange={handleChange} onBlur={handleBlur}
                aria-invalid={Boolean(showError('dueDate'))} aria-describedby="dueDate-error" disabled={submitting}
              />
              {showError('dueDate') && <p id="dueDate-error" className="field-error">{errors.dueDate}</p>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="category">Categoria *</label>
            <select
              id="category" name="category" value={values.category} onChange={handleChange} onBlur={handleBlur}
              aria-invalid={Boolean(showError('category'))} aria-describedby="category-error" disabled={submitting}
            >
              <option value="">Selecione...</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            {showError('category') && <p id="category-error" className="field-error">{errors.category}</p>}
          </div>

          <div className="field">
            <label htmlFor="notes">Observações</label>
            <textarea
              id="notes" name="notes" value={values.notes} onChange={handleChange} onBlur={handleBlur}
              placeholder="Opcional" disabled={submitting} aria-describedby="notes-hint"
            />
            <p id="notes-hint" className={showError('notes') ? 'field-error' : 'field-hint'}>
              {values.notes.length}/{NOTES_LIMIT} caracteres
            </p>
          </div>

          <div className="field">
            <label>
              <input type="checkbox" name="recurring" checked={values.recurring} onChange={handleChange} disabled={submitting} />{' '}
              Conta recorrente (repete todo mês)
            </label>
          </div>

          <div className="actions-row">
            <Button type="submit" icon="check" loading={submitting}>
              {submitting ? 'Salvando...' : 'Cadastrar conta'}
            </Button>
            <Button variant="ghost" to="/contas">Cancelar</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default NewBill
