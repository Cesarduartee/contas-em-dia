import { useEffect } from 'react'

/** Atualiza o título da aba do navegador para cada página. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Contas em Dia` : 'Contas em Dia'
  }, [title])
}
