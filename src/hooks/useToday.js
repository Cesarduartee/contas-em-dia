import { useEffect, useState } from 'react'
import { startOfDay, toISODate } from '../utils/dates'

const CHECK_INTERVAL_MS = 60 * 1000

/** Retorna a data de hoje e a atualiza sozinho quando o dia vira com a aba aberta. */
export function useToday() {
  const [today, setToday] = useState(() => startOfDay(new Date()))

  useEffect(() => {
    const timer = setInterval(() => {
      const now = startOfDay(new Date())
      setToday((current) => (toISODate(current) === toISODate(now) ? current : now))
    }, CHECK_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [])

  return today
}
