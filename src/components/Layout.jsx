import { Link, Outlet } from 'react-router-dom'
import Breadcrumb from './Breadcrumb'
import Header from './Header'
import styles from './Layout.module.css'

/** Estrutura comum a todas as páginas: cabeçalho, migalhas, conteúdo (<Outlet />) e rodapé. */
function Layout() {
  return (
    <>
      <a href="#conteudo" className={styles.skip}>
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className={styles.main}>
        <Breadcrumb />
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <span>Contas em Dia · MVP acadêmico PUC-Rio · dados fictícios</span>
        <Link to="/?erro=1">Simular falha do servidor</Link>
      </footer>
    </>
  )
}

export default Layout
