import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from './Button'
import Icon from './Icon'
import Tooltip from './Tooltip'
import { useTheme } from '../hooks/useTheme'
import styles from './Header.module.css'

const NAV_LINKS = [
  { to: '/', label: 'Início', icon: 'home' },
  { to: '/contas', label: 'Contas', icon: 'list' },
  { to: '/calendario', label: 'Calendário', icon: 'calendar' },
  { to: '/sobre', label: 'Sobre', icon: 'info' },
]

function isActive(linkPath, currentPath) {
  return linkPath === '/' ? currentPath === '/' : currentPath.startsWith(linkPath)
}

/** Cabeçalho com logo, links de navegação (link ativo via useLocation), modo escuro e menu hambúrguer. */
function Header() {
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()
  // O menu mobile fica aberto para a rota em que foi aberto: ao navegar, fecha sozinho.
  const [menuPath, setMenuPath] = useState(null)
  const menuOpen = menuPath === pathname

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <img src="/favicon.svg" alt="" width="32" height="32" />
          <span>Contas em Dia</span>
        </Link>

        <nav
          id="menu-principal"
          aria-label="Menu principal"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`${styles.link} ${isActive(link.to, pathname) ? styles.active : ''}`}
              aria-current={isActive(link.to, pathname) ? 'page' : undefined}
            >
              <Icon name={link.icon} size={18} />
              {link.label}
            </Link>
          ))}
          <Button to="/contas/nova" icon="plus" size="sm" className={styles.cta}>
            Nova conta
          </Button>
        </nav>

        <div className={styles.tools}>
          <Tooltip text={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'} position="bottom">
            <Button
              variant="ghost"
              size="icon"
              icon={theme === 'dark' ? 'sun' : 'moon'}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            />
          </Tooltip>
          <Button
            variant="ghost"
            size="icon"
            icon={menuOpen ? 'close' : 'menu'}
            className={styles.hamburger}
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
          />
        </div>
      </div>
    </header>
  )
}

export default Header
