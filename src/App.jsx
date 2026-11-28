import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { BillsProvider } from './context/BillsProvider'
import About from './pages/About'
import BillDetail from './pages/BillDetail'
import Bills from './pages/Bills'
import Calendar from './pages/Calendar'
import Home from './pages/Home'
import NewBill from './pages/NewBill'
import NotFound from './pages/NotFound'

/** Tabela de rotas da aplicação. */
function App() {
  return (
    <BillsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="contas" element={<Bills />} />
          <Route path="contas/nova" element={<NewBill />} />
          <Route path="contas/:id" element={<BillDetail />} />
          <Route path="calendario" element={<Calendar />} />
          <Route path="sobre" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BillsProvider>
  )
}

export default App
