import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import * as billsService from '../services/billsService'

import { BillsContext } from './BillsContext'

/**
 * Carrega as contas uma única vez e compartilha estado + ações com todas as páginas.
 * Para simular falha do servidor, acesse qualquer página com ?erro=1.
 */
export function BillsProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const simulateError = searchParams.get('erro') === '1'

  const [bills, setBills] = useState([])
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, error: null })

  // Cada combinação (modo de erro + tentativa) é uma requisição; "carregando" é derivado.
  const requestKey = `${simulateError}:${attempt}`
  const loading = result.key !== requestKey
  const error = loading ? null : result.error

  useEffect(() => {
    let cancelled = false

    billsService
      .fetchBills({ fail: simulateError })
      .then((data) => {
        if (cancelled) return
        setBills(data)
        setResult({ key: requestKey, error: null })
      })
      .catch((requestError) => {
        if (!cancelled) setResult({ key: requestKey, error: requestError.message })
      })

    // Evita atualizar o estado se o componente sair da tela antes da resposta.
    return () => {
      cancelled = true
    }
  }, [simulateError, requestKey])

  const reload = useCallback(() => {
    if (simulateError) {
      const next = new URLSearchParams(searchParams)
      next.delete('erro')
      setSearchParams(next)
    } else {
      setAttempt((current) => current + 1)
    }
  }, [simulateError, searchParams, setSearchParams])

  const addBill = useCallback(async (data) => {
    const created = await billsService.createBill(data)
    setBills((current) => [...current, created])
    return created
  }, [])

  const payBill = useCallback(async (id) => {
    const result = await billsService.markBillAsPaid(id)
    setBills((current) =>
      current.map((bill) => (bill.id === id ? { ...bill, paid: true, paidAt: result.paidAt } : bill)),
    )
  }, [])

  const deleteBill = useCallback(async (id) => {
    await billsService.removeBill(id)
    setBills((current) => current.filter((bill) => bill.id !== id))
  }, [])

  const resetBills = useCallback(async () => {
    await billsService.resetData()
    setAttempt((current) => current + 1)
  }, [])

  const value = useMemo(
    () => ({ bills, loading, error, reload, addBill, payBill, deleteBill, resetBills }),
    [bills, loading, error, reload, addBill, payBill, deleteBill, resetBills],
  )

  return <BillsContext.Provider value={value}>{children}</BillsContext.Provider>
}
