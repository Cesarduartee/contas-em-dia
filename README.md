# Contas em Dia

Painel pessoal para **acompanhar contas a pagar**: mostra o que vence em breve, destaca o que está atrasado e exibe o progresso de pagamentos do mês, com calendário de vencimentos.

> MVP da disciplina **Sprint: Desenvolvimento Front-end Avançado** — PUC-Rio.
> Todos os dados são **fictícios** (arquivo `src/data/contas.json`).
>
> Repositório: https://github.com/Cesarduartee/contas-em-dia

## Funcionalidades

- **Início**: totais do mês (total, pago, a pagar, em atraso), barra de progresso mensal, lista de contas atrasadas e dos próximos vencimentos.
- **Contas**: lista com busca por texto (ignora acentos), filtros por situação e categoria (guardados na URL) e atalho para marcar como paga.
- **Detalhe da conta** (`/contas/:id`): dados completos, marcar como paga e excluir, ambos com modal de confirmação.
- **Nova conta** (`/contas/nova`): formulário com validação em tempo real, alerta de sucesso e redirecionamento.
- **Calendário** *(elemento original)*: visão mensal dos vencimentos com pontos coloridos por situação e lista do dia selecionado.
- **Selos de dias para vencer** ("Vence em 3 dias", "Atrasada há 5 dias") e destaque visual das contas atrasadas.
- **Modo escuro**, lembrado entre visitas.
- **Servidor simulado**: os dados vêm de um JSON local, lido por um serviço com atraso artificial (`setTimeout` + `Promise`). As alterações do usuário ficam no `localStorage`.
- **Simulação de erro**: acrescente `?erro=1` a qualquer URL (ou use o link "Simular falha do servidor" no rodapé) para ver a mensagem *"Erro ao carregar dados"* e o botão *Tentar novamente*.
- **Responsivo**: desktop, tablet e celular (menu hambúrguer no celular).
- **Acessibilidade básica**: rótulos em campos, `aria-*`, foco visível, link "Pular para o conteúdo", modal com `Esc`.

## Tecnologias

- [React](https://react.dev/) 19 + [Vite](https://vite.dev/) 8
- [React Router DOM](https://reactrouter.com/) 7
- CSS puro (variáveis CSS) + CSS Modules
- [oxlint](https://oxc.rs/docs/guide/usage/linter) (linter padrão do template Vite)
- Nenhum serviço pago ou back-end real

## Instalação

Pré-requisitos: **Node.js 20.19 ou superior** (desenvolvido com Node 24) e npm.

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo de desenvolvimento
npm run dev
# abra o endereço exibido (normalmente http://localhost:5173)

# 3. Gere a versão de produção
npm run build

# 4. (opcional) visualize a versão de produção
npm run preview

# 5. (opcional) verifique o código
npm run lint
```

## Estrutura de pastas

```
├── docs/screenshots/        # capturas de tela (desktop, tablet e celular)
├── public/                  # favicon
├── ROTEIRO_VIDEO.md         # roteiro do vídeo de apresentação
└── src/
    ├── components/          # componentes reutilizáveis (+ CSS Modules)
    ├── context/             # BillsContext e BillsProvider (estado global das contas)
    ├── data/                # contas.json (dados fictícios) e categories.js
    ├── hooks/               # useBills, useTheme, useToday, useDocumentTitle
    ├── pages/               # uma pasta/arquivo por página (rotas)
    ├── services/            # billsService (servidor simulado) e storage (localStorage)
    ├── styles/              # variables.css (tema claro/escuro), global.css, layout.css
    ├── utils/               # datas, moeda, situação da conta e filtros
    ├── App.jsx              # tabela de rotas
    └── main.jsx             # ponto de entrada (BrowserRouter)
```

## Páginas e rotas

| Rota | Página | Descrição |
|---|---|---|
| `/` | `Home` | Painel com totais, progresso, atrasadas e próximos vencimentos |
| `/contas` | `Bills` | Lista com busca e filtros |
| `/contas/nova` | `NewBill` | Cadastro de conta |
| `/contas/:id` | `BillDetail` | Detalhe, pagar e excluir |
| `/calendario` | `Calendar` | Calendário mensal de vencimentos |
| `/sobre` | `About` | Sobre o projeto e restauração dos dados |
| `*` | `NotFound` | Página 404 |

## Componentes reutilizados

| Componente | Função | Páginas / componentes em que aparece |
|---|---|---|
| `Button` | Botão com estilo próprio, animação de hover/clique e estado de carregamento (também vira `Link` com a prop `to`) | Todas as páginas, `Header`, `ConfirmModal`, `BillListItem`, `DataBoundary` |
| `BillListItem` | Linha de conta com selo de vencimento, destaque de atraso e ações rápidas | Início, Contas, Calendário |
| `SearchBar` | Campo de busca com input, botão e botão de limpar | Início (redireciona para a busca), Contas (filtra a lista) |
| `Alert` | Feedback de sucesso, erro, aviso ou informação | Início, Contas, Detalhe, Nova conta, Sobre, `DataBoundary` |
| `Tooltip` | Explicação rápida em hover/foco de teclado | `Header` (tema), `BillListItem` (ver/pagar), Detalhe, Calendário, Sobre |
| `ConfirmModal` | Modal de confirmação para ações críticas | Detalhe (pagar/excluir), Sobre (restaurar), e via `PayBillModal` em Início, Contas, Calendário |
| `Card` / `StatCard` | Contêiner visual e indicador numérico | `Card`: todas as páginas; `StatCard`: Início, Contas, Calendário |
| `Loader` / `DataBoundary` | Estados de carregamento e erro de qualquer requisição | Início, Contas, Detalhe, Calendário |
| `Header` / `Breadcrumb` / `Layout` | Navegação principal, migalhas de pão e estrutura comum | Todas as páginas |
| `DueBadge`, `ProgressBar`, `EmptyState`, `PayBillModal`, `Icon` | Selo de dias para vencer, barra de progresso, mensagem de lista vazia, modal de pagamento e ícones SVG | Início, Contas, Detalhe, Calendário |

## Hooks

### Navegação (React Router)

| Hook | Onde é usado | Para quê |
|---|---|---|
| `useNavigate` | `NewBill`, `BillDetail`, `Home`, `NotFound` | Redirecionar após cadastrar/excluir, ir à busca, botão "Voltar" |
| `useParams` | `BillDetail` | Ler o `:id` da URL `/contas/:id` |
| `useLocation` | `Header`, `Breadcrumb`, `NotFound`, `Bills`, `BillDetail` | Link ativo no menu, migalhas de pão, mostrar a URL inexistente e ler mensagens enviadas entre páginas (`state`) |
| `useSearchParams` | `Bills`, `BillsProvider` | Guardar busca/filtros na URL e ler `?erro=1` |

### React e hooks próprios

- `useState` e `useEffect`: formulários, modais, busca, carregamento de dados, temporizadores (com limpeza).
- `useBills` *(custom hook)*: acessa o contexto e devolve contas, estados `loading`/`error`, ações (`addBill`, `payBill`, `deleteBill`) e totais derivados.
- `useTheme`: modo escuro com `localStorage`.
- `useToday`: data de hoje que se atualiza quando o dia vira.
- `useDocumentTitle`: título da aba por página.

## Servidor simulado

`src/services/billsService.js` expõe `fetchBills`, `createBill`, `markBillAsPaid`, `removeBill` e `resetData`. Cada função devolve uma `Promise` resolvida após ~700 ms (`setTimeout`). Os dados base vêm de `src/data/contas.json`; as datas de vencimento são relativas ao mês atual (`monthOffset` + `day`) para que a demonstração sempre tenha contas atrasadas e a vencer. Mudanças do usuário (criar, pagar, excluir) são gravadas no `localStorage` (`contas-em-dia:v1`) e aplicadas por cima do JSON.

## Capturas de tela

Todas em [`docs/screenshots`](docs/screenshots).

| Início (desktop) | Início (celular) |
|---|---|
| ![Início no desktop](docs/screenshots/desktop-01-inicio.png) | ![Início no celular](docs/screenshots/mobile-01-inicio.png) |

| Contas | Detalhe + confirmação |
|---|---|
| ![Contas](docs/screenshots/desktop-02-contas.png) | ![Modal](docs/screenshots/desktop-06-modal-confirmacao.png) |

| Nova conta (validação) | Calendário |
|---|---|
| ![Nova conta](docs/screenshots/desktop-07-nova-validacao.png) | ![Calendário](docs/screenshots/desktop-08-calendario.png) |

| Erro ao carregar | Página 404 |
|---|---|
| ![Erro](docs/screenshots/desktop-11-erro-servidor.png) | ![404](docs/screenshots/desktop-10-404.png) |

| Menu no celular | Tema escuro |
|---|---|
| ![Menu](docs/screenshots/mobile-12-menu-hamburguer.png) | ![Tema escuro](docs/screenshots/desktop-13-tema-escuro.png) |

## Autor

Projeto acadêmico — César Duarte.
