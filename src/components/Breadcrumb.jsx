import { Link, useLocation } from 'react-router-dom'
import { useBills } from '../hooks/useBills'
import styles from './Breadcrumb.module.css'

const SEGMENT_LABELS = {
  contas: 'Contas',
  nova: 'Nova conta',
  calendario: 'Calendário',
  sobre: 'Sobre',
}

/** Migalhas de pão geradas a partir da URL atual (useLocation). */
function Breadcrumb() {
  const { pathname } = useLocation()
  const { findBillById } = useBills()
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length === 0) return null

  const crumbs = segments.map((segment, index) => {
    const to = `/${segments.slice(0, index + 1).join('/')}`
    const isBillDetail = segments[0] === 'contas' && index === 1 && segment !== 'nova'
    const label = isBillDetail
      ? findBillById(segment)?.name ?? 'Detalhe da conta'
      : SEGMENT_LABELS[segment] ?? 'Página não encontrada'
    return { to, label }
  })

  return (
    <nav aria-label="Você está em" className={styles.breadcrumb}>
      <ol>
        <li>
          <Link to="/">Início</Link>
        </li>
        {crumbs.map((crumb, index) => (
          <li key={crumb.to}>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.label}</span>
            ) : (
              <Link to={crumb.to}>{crumb.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumb
