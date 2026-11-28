const CURRENCY_FORMATTER = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatCurrency(value) {
  return CURRENCY_FORMATTER.format(value)
}

/** Soma o campo `amount` de uma lista de contas. */
export function sumAmounts(bills) {
  return bills.reduce((total, bill) => total + bill.amount, 0)
}
