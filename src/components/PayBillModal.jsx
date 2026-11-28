import { useState } from 'react'
import ConfirmModal from './ConfirmModal'
import { useBills } from '../hooks/useBills'
import { formatCurrency } from '../utils/format'

/**
 * Modal de confirmação de pagamento, reutilizado em Início, Contas, Calendário e Detalhe.
 * `bill` define qual conta será paga; `null` mantém o modal fechado.
 */
function PayBillModal({ bill, onClose, onPaid }) {
  const { payBill } = useBills()
  const [saving, setSaving] = useState(false)

  const handleConfirm = async () => {
    setSaving(true)
    try {
      await payBill(bill.id)
      onPaid?.(bill)
    } finally {
      setSaving(false)
      onClose()
    }
  }

  return (
    <ConfirmModal
      open={Boolean(bill)}
      title="Marcar conta como paga?"
      message={bill ? `${bill.name} — ${formatCurrency(bill.amount)}. Essa ação registra o pagamento com a data de hoje.` : ''}
      confirmText="Sim, marcar como paga"
      loading={saving}
      onConfirm={handleConfirm}
      onCancel={onClose}
    />
  )
}

export default PayBillModal
