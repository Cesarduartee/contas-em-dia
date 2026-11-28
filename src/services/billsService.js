import seedBills from '../data/contas.json'
import { toISODate } from '../utils/dates'
import { clearStoredState, readStoredState, writeStoredState } from './storage'

/** Tempo artificial de resposta, para simular a latência de um servidor. */
const NETWORK_DELAY_MS = 700

function simulateRequest(action, { delay = NETWORK_DELAY_MS, fail = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        reject(new Error('Não foi possível conectar ao servidor.'))
        return
      }
      try {
        resolve(action())
      } catch (error) {
        reject(error)
      }
    }, delay)
  })
}

/** Transforma a referência relativa do JSON ({ monthOffset, day }) em data ISO do mês real. */
function resolveDueDate({ monthOffset, day }, today = new Date()) {
  const firstOfMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1)
  const lastDay = new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth() + 1, 0).getDate()
  return toISODate(new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth(), Math.min(day, lastDay)))
}

function buildSeedBills() {
  return seedBills.map(({ dueRef, ...bill }) => {
    const dueDate = resolveDueDate(dueRef)
    return { ...bill, dueDate, paidAt: bill.paid ? dueDate : null }
  })
}

/** JSON de exemplo + alterações do usuário guardadas no localStorage. */
function loadAllBills() {
  const stored = readStoredState()
  const fromJson = buildSeedBills()
    .filter((bill) => !stored.removed.includes(bill.id))
    .map((bill) => ({ ...bill, ...stored.changes[bill.id] }))
  const created = stored.created.filter((bill) => !stored.removed.includes(bill.id))
  return [...fromJson, ...created]
}

/** GET /contas — lista as contas. `fail: true` simula um erro de servidor. */
export function fetchBills({ fail = false } = {}) {
  return simulateRequest(loadAllBills, { fail })
}

/** POST /contas — cadastra uma nova conta. */
export function createBill(data) {
  return simulateRequest(() => {
    const bill = {
      id: `c-${Date.now()}`,
      name: data.name.trim(),
      category: data.category,
      amount: Number(data.amount),
      dueDate: data.dueDate,
      paid: false,
      paidAt: null,
      recurring: Boolean(data.recurring),
      notes: (data.notes || '').trim(),
    }
    const stored = readStoredState()
    writeStoredState({ ...stored, created: [...stored.created, bill] })
    return bill
  })
}

/** PATCH /contas/:id — marca uma conta como paga. */
export function markBillAsPaid(id) {
  return simulateRequest(() => {
    const paidAt = toISODate(new Date())
    const stored = readStoredState()
    const wasCreatedByUser = stored.created.some((bill) => bill.id === id)

    if (wasCreatedByUser) {
      const created = stored.created.map((bill) => (bill.id === id ? { ...bill, paid: true, paidAt } : bill))
      writeStoredState({ ...stored, created })
    } else {
      writeStoredState({ ...stored, changes: { ...stored.changes, [id]: { paid: true, paidAt } } })
    }
    return { id, paid: true, paidAt }
  })
}

/** DELETE /contas/:id — remove uma conta. */
export function removeBill(id) {
  return simulateRequest(() => {
    const stored = readStoredState()
    writeStoredState({ ...stored, removed: [...stored.removed, id] })
    return id
  })
}

/** Apaga as alterações do usuário e volta aos dados de exemplo. */
export function resetData() {
  return simulateRequest(() => {
    clearStoredState()
    return true
  }, { delay: 400 })
}
