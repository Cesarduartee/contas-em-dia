# Roteiro do vídeo — Contas em Dia (máx. 5 min)

**Antes de gravar:** rode `npm run dev`, abra o navegador em `http://localhost:5173` com a janela larga, o VS Code ao lado com a pasta do projeto aberta e o DevTools fechado (abra só no item 4 para mostrar o modo responsivo). Se quiser reiniciar os dados, vá em *Sobre → Restaurar dados de exemplo*.

**Tempo total previsto: ~4 min 30 s** (sobra folga para não passar de 5 min).

---

## 1. Objetivo da aplicação — 0:00 a 0:25 (≈ 25 s)

**Na tela:** página **Início** (`/`) com os cartões de totais e a barra de progresso.

**Fala sugerida:**
> "Olá, este é o Contas em Dia, meu MVP de Front-end Avançado. O problema que ele resolve é a bagunça de acompanhar contas a pagar: aluguel, luz, internet, cartão. Ele mostra o que já foi pago, o que vence em breve e o que está atrasado, com calendário de vencimentos. Todos os dados são fictícios e vêm de um JSON local que simula um servidor."

**Arquivos:** nenhum (só o app).

---

## 2. Componentes reutilizáveis — 0:25 a 2:15 (≈ 1 min 50 s)

**Na tela:** alternar entre o app e o VS Code, abrindo `src/components/`.

| Tempo | O que mostrar | Arquivo(s) |
|---|---|---|
| 0:25–0:40 | Estrutura de pastas: `components/`, `pages/`, `hooks/`, `services/`, `data/`, `styles/` | explorador do VS Code |
| 0:40–1:05 | **`BillListItem`** — mostrar o código e depois as 3 páginas que o usam: **Início**, **Contas** e **Calendário** (clicar em um dia). Destacar a conta atrasada em vermelho e o selo "Vence em N dias" (`DueBadge`). | `components/BillListItem.jsx`, `DueBadge.jsx` |
| 1:05–1:30 | **`Button`** — estilo próprio, animação ao passar o mouse/clicar, estado `loading`; aparece em todas as páginas (Nova conta, Marcar como paga, Cadastrar). Mostrar a prop `variant` e a prop `to` (vira Link). | `components/Button.jsx`, `Button.module.css` |
| 1:30–1:50 | **`SearchBar`** — usada no **Início** (redireciona para a busca) e em **Contas** (filtra a lista, guarda `?q=` na URL). Digitar "agua" para mostrar a busca sem acento. | `components/SearchBar.jsx`, `utils/filterBills.js` |
| 1:50–2:05 | **`ConfirmModal`** — via `PayBillModal`, abrir em Início/Contas/Detalhe (mesmo modal em 3 páginas). Mostrar também **`Alert`** (aviso de atrasadas no Início, sucesso após pagar) e **`Tooltip`** (passar o mouse nos ícones). | `components/ConfirmModal.jsx`, `PayBillModal.jsx`, `Alert.jsx`, `Tooltip.jsx` |
| 2:05–2:15 | Mostrar a tabela do README ("Componentes reutilizados") como resumo. | `README.md` |

**Fala sugerida:**
> "A aplicação foi dividida em componentes pequenos. O BillListItem mostra uma conta e é usado no Início, em Contas e no Calendário. O Button tem estilo próprio, animação e estado de carregamento, e aparece em todas as páginas. A SearchBar aparece no Início e em Contas. E o ConfirmModal, junto com Alert e Tooltip, dá feedback em várias telas. Assim, mudo o visual em um lugar só."

---

## 3. Navegação, hooks e rota 404 — 2:15 a 3:15 (≈ 1 min)

**Na tela:** VS Code em `src/App.jsx`, depois nos arquivos dos hooks, voltando ao app para provar cada um.

| Tempo | O que mostrar | Arquivo(s) |
|---|---|---|
| 2:15–2:30 | **React Router**: `BrowserRouter` em `main.jsx` e a tabela de `<Routes>` em `App.jsx` (rotas aninhadas com `Layout` + `<Outlet />`). | `main.jsx`, `App.jsx`, `components/Layout.jsx` |
| 2:30–2:42 | **`useLocation`**: no `Header` (link ativo) e `Breadcrumb` (migalhas). No app, navegar e mostrar o menu e as migalhas mudando. | `components/Header.jsx`, `components/Breadcrumb.jsx` |
| 2:42–2:52 | **`useParams`**: abrir uma conta (`/contas/:id`) e mostrar `const { id } = useParams()` e `findBillById(id)`. | `pages/BillDetail.jsx` |
| 2:52–3:02 | **`useNavigate`**: cadastrar uma conta em *Nova conta* → alerta de sucesso → redireciona para o detalhe. Mencionar também `useSearchParams` nos filtros. | `pages/NewBill.jsx`, `pages/Bills.jsx` |
| 3:02–3:15 | **Rota 404**: `<Route path="*" element={<NotFound />} />`; digitar uma URL inexistente (ex.: `/abc`) e mostrar a página 404 com botões "Ir para o início" e "Voltar". | `App.jsx`, `pages/NotFound.jsx` |

**Fala sugerida:**
> "A navegação usa React Router. useLocation lê a URL no Header e nas migalhas. useParams captura o id da conta no detalhe. useNavigate redireciona depois de cadastrar uma conta. A última rota, com asterisco, mostra a página 404 quando o endereço não existe."

(Opcional, se sobrar tempo: citar `useState`, `useEffect` e o hook próprio `useBills` em `hooks/useBills.js`.)

---

## 4. Usabilidade — 3:15 a 4:30 (≈ 1 min 15 s)

**Na tela:** app no navegador; no final, DevTools em modo responsivo.

| Tempo | O que mostrar | Arquivo(s) |
|---|---|---|
| 3:15–3:30 | **Loaders**: recarregar a página e mostrar o spinner "Carregando suas contas..." (servidor simulado com `setTimeout`). | `components/Loader.jsx`, `services/billsService.js` |
| 3:30–3:45 | **Erro**: abrir `/?erro=1` (ou o link "Simular falha do servidor" no rodapé) → "Erro ao carregar dados" → clicar em *Tentar novamente*. | `components/DataBoundary.jsx` |
| 3:45–3:55 | **Mensagem condicional**: em *Contas*, buscar "zzz" → "Nenhuma conta encontrada" + *Limpar filtros*. | `components/EmptyState.jsx` |
| 3:55–4:05 | **Feedback de ações e validação**: *Nova conta* com campos vazios (erros em vermelho); marcar uma conta como paga (modal → alerta de sucesso → progresso sobe). | `pages/NewBill.jsx` |
| 4:05–4:15 | **Tooltips**: passar o mouse sobre os ícones de olho/check e sobre o botão de tema; ativar o **modo escuro**. | `components/Tooltip.jsx`, `hooks/useTheme.js` |
| 4:15–4:30 | **Layout responsivo**: DevTools → tablet (820 px) e celular (390 px); mostrar o menu hambúrguer e o calendário no celular. | `components/Header.module.css`, `styles/layout.css` |

**Fala sugerida:**
> "Para a usabilidade, a aplicação mostra loader enquanto carrega, mensagem de erro com botão de tentar novamente, e mensagens como 'nenhuma conta encontrada'. Formulários validam os campos, e toda ação dá retorno com alertas. Os ícones têm tooltips, há modo escuro, e o layout se adapta a desktop, tablet e celular, com menu hambúrguer."

---

## 5. Encerramento — 4:30 a 4:45 (≈ 15 s)

**Na tela:** página do repositório no GitHub (ou o README no VS Code).

**Fala sugerida:**
> "Esse foi o Contas em Dia. O código está no GitHub, com README e instruções para rodar. Obrigado!"

---

### Checklist rápido antes de enviar o vídeo
- [ ] Duração **menor que 5:00** (ultrapassar tem desconto de 0,5 ponto).
- [ ] Os 4 pontos foram cobertos, nesta ordem: objetivo → componentes → navegação (3 hooks + 404) → usabilidade.
- [ ] Mostrou **pelo menos 4 componentes** em **páginas diferentes**.
- [ ] Mostrou **pelo menos 3 hooks de navegação** (`useLocation`, `useParams`, `useNavigate`).
- [ ] Link do vídeo e do repositório enviados como texto completo (`https://...`), não como hyperlink.
