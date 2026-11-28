import { useState } from 'react'
import { Link } from 'react-router-dom'
import Alert from '../components/Alert'
import Button from '../components/Button'
import Card from '../components/Card'
import ConfirmModal from '../components/ConfirmModal'
import Tooltip from '../components/Tooltip'
import { useBills } from '../hooks/useBills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

/** Sobre o projeto + restauração dos dados de exemplo. */
function About() {
  useDocumentTitle('Sobre')
  const { resetBills } = useBills()
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [done, setDone] = useState(false)

  const handleReset = async () => {
    setResetting(true)
    await resetBills()
    setResetting(false)
    setConfirmReset(false)
    setDone(true)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Sobre o Contas em Dia</h1>
      </div>

      <Card title="Para que serve">
        <p>
          O Contas em Dia é um painel pessoal para acompanhar contas a pagar: mostra o que vence em breve, destaca
          o que está atrasado e ajuda a ver o progresso de pagamentos do mês.
        </p>
        <p>
          Projeto acadêmico (MVP) da disciplina <strong>Sprint: Desenvolvimento Front-end Avançado</strong> — PUC-Rio.
          Todos os dados exibidos são fictícios.
        </p>
      </Card>

      <Card title="Como os dados funcionam">
        <ul>
          <li>As contas de exemplo vêm de um arquivo JSON local, lido por um serviço que simula a latência de um servidor.</li>
          <li>Tudo o que você cadastra, paga ou exclui fica salvo no <strong>localStorage</strong> do seu navegador.</li>
          <li>
            Para ver o estado de erro, use <Link to="/contas?erro=1">?erro=1</Link> na URL (ou o link do rodapé).
          </li>
        </ul>
      </Card>

      <Card title="Dados de exemplo">
        {done && <Alert type="success" onClose={() => setDone(false)}>Dados de exemplo restaurados.</Alert>}
        <p>Apague suas alterações e volte às contas de exemplo originais.</p>
        <Tooltip text="Remove contas criadas e pagamentos registrados">
          <Button variant="secondary" icon="trash" onClick={() => setConfirmReset(true)}>
            Restaurar dados de exemplo
          </Button>
        </Tooltip>
      </Card>

      <ConfirmModal
        open={confirmReset}
        title="Restaurar dados de exemplo?"
        message="As contas que você cadastrou e os pagamentos registrados serão apagados."
        confirmText="Sim, restaurar"
        variant="danger"
        loading={resetting}
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  )
}

export default About
