# Roteiro de Apresentação — OpenBoard em React

**Trabalho Final (N3) — Portabilidade do OpenBoard para React**  
**Disciplina:** Desenvolvimento Front-end  
**Instituição:** UniSatc  
**Tempo total:** 10 minutos (até 6 min de demonstração + 4 min de perguntas)  
**Versão:** 1.0

---

## 1. Abertura (1 min)

### 1.1 Boas-vindas e contexto

> "Boa tarde, tudo bem? Meu nome é [Nome], sou aluno do curso de [Curso] na UniSatc e vou apresentar o Trabalho Final (N3) da disciplina de Desenvolvimento Front-end.
>
> O projeto é o **OpenBoard em React**, uma portabilidade do quadro de vagas OpenBoard — originalmente desenvolvido em HTML, CSS e JavaScript puro nas aulas de Fundamentos — para uma **Single Page Application (SPA)** em React, aplicando os conceitos das aulas React I a IV: componentes, props, children, listas, state, hooks, formulários controlados, renderização condicional, consumo de API e roteamento."

### 1.2 O que é o OpenBoard

> "O OpenBoard é um índice aberto de vagas de startups de tecnologia. Ele permite que qualquer pessoa busque oportunidades sem cadastro e sem barreiras, filtrando por cargo, área e regime de contratação, visualizando detalhes de cada vaga e, se desejar, publicando uma nova vaga."

### 1.3 Equipe

| Integrante | GitHub | Função |
|------------|--------|--------|
| [Nome 1] | [@usuario1] | Desenvolvimento Front-end |
| [Nome 2] | [@usuario2] | Desenvolvimento Front-end |

> "O trabalho foi desenvolvido em dupla, conforme o plano de ensino. Ambos os integrantes têm commits no repositório e estarão presentes na apresentação."

---

## 2. Demonstração Funcional (6 min)

**Objetivo:** mostrar o sistema rodando ao vivo em `http://localhost:5173`, navegando pelas três telas principais na ordem esperada pela avaliação.

### 2.1 Passo 1 — Abrir a home (1 min)

**O que mostrar:**
- Texto de carregamento ("Carregando vagas...") seguido pela lista de vagas.
- Título da aba do navegador mostrando o número de vagas (ex: "8 vagas | OpenBoard").
- Layout: Header fixo, Hero, seção de vagas com filtros ao lado, Newsletter, Depoimentos e Footer.
- Responsividade: abrir o DevTools em modo dispositivo (375 px de largura) e confirmar que não há rolagem horizontal e nenhum elemento ultrapassa a borda direita.

**RF coberto:** RF1a, RF1b, RF4g

### 2.2 Passo 2 — Filtros e título da aba (1 min)

**O que mostrar:**
1. Marcar "Estágio" no filtro de Regime de contratação → lista mostra apenas estágios.
2. Marcar também "Efetivo" → lista mostra ambos os tipos.
3. Marcar "Estágio" + "Design" no filtro de Área → lista mostra apenas vagas que são simultaneamente Estágio e área Design.
4. Observar o contador "X vagas filtradas" mudar a cada clique.
5. Clicar em "Limpar" → todos os filtros são desmarcados e a lista volta completa.
6. Observar o título da aba mudar conforme os filtros são aplicados/removidos.

**RF coberto:** RF4a, RF4b, RF4c, RF4d, RF4e, RF4f, RF4g

### 2.3 Passo 3 — Busca por cargo (1 min)

**O que mostrar:**
1. Digitar "design" no campo de busca → lista mostra apenas vagas com "design" no cargo.
2. Limpar e digitar "DESIGN" (maiúsculo) → mesmo resultado (busca case-insensitive).
3. Com um filtro ativo (ex: "Efetivo"), digitar um cargo → busca funciona em conjunto com os filtros.

**RF coberto:** RF5a, RF5b, RF5c

### 2.4 Passo 4 — Detalhe da vaga e navegação (1 min)

**O que mostrar:**
1. Clicar em "Ver vaga" em um card → abre `/vagas/:id` sem recarregar a página.
2. Página de detalhe exibe: empresa, cargo, salário, modalidade, descrição e link "Voltar para as vagas".
3. Navegar entre vagas usando os botões "Anterior" e "Próxima".
4. Digitar `/vagas/999` na barra de endereços → exibe "Vaga não encontrada".
5. Digitar qualquer rota inexistente (ex: `/qualquer-coisa`) → exibe a página 404 com link para a home.

**RF coberto:** RF6a, RF6b, RF6c

### 2.5 Passo 5 — Cadastro de vaga: formulário vazio (1 min)

**O que mostrar:**
1. Clicar em "Publicar vaga" no Header → abre `/publicar` sem recarregar.
2. Clicar em "Publicar vaga por R$ 299" com o formulário vazio → mensagem de erro aparece, nada é enviado, o que foi digitado (se houver) é mantido.

**RF coberto:** RF7a, RF7c

### 2.6 Passo 6 — Cadastro de vaga: envio com sucesso (1 min)

**O que mostrar:**
1. Preencher os 7 campos (empresa, cargo, salário, modelo, tipo, área, descrição).
2. Clicar em "Publicar vaga por R$ 299".
3. O formulário some.
4. Aparecem: mensagem de confirmação ("Vaga publicada com sucesso"), um card da vaga com os dados digitados e um botão/link "Voltar para a Home".

**RF coberto:** RF7b, RF7d

### 2.7 Passo 7 — Persistência após F5 (30 seg)

**O que mostrar:**
1. Voltar para a home.
2. Apertar F5 (recarregar a página).
3. Abrir `/qualquer-coisa` e depois voltar.
4. Confirmar que a vaga cadastrada aparece na lista da home junto com as vagas do `vagas.json`.
5. Confirmar que a vaga continua lá depois do recarregamento (localStorage).

**RF coberto:** RF8a, RF8b

---

## 3. Requisitos Técnicos (1 min)

### 3.1 Setup e estrutura (RT1)

> "O projeto foi criado com Vite, usando React e ESLint. Instalamos o `react-router` (não `react-router-dom`). A estrutura de pastas segue exatamente o especificado no trabalho: `public/api/vagas.json`, `src/components/`, `src/pages/`, `src/services/`, `src/data/`, `src/assets/`, `src/App.css`, `src/App.jsx`, `src/index.css`, `src/main.jsx`."

### 3.2 Componentização, props e children (RT2)

> "Cada seção do OpenBoard é um componente separado em `src/components/`: Header, Footer, Hero, JobCard, Vagas, News, Depoimentos, DepoimentoCard, Layout. O `JobCard` recebe os dados apenas por props e é usado tanto na lista de vagas quanto no card de confirmação do cadastro. O `Hero` recebe `titulo`, `subtitulo` e `children`, e é usado no topo da home."

### 3.3 Estado, hooks e listas (RT3)

> "Vagas e depoimentos são renderizados com `.map()` e `key={item.id}`, sem avisos de chave no console. Newsletter, cadastro e filtros usam `value` (ou `checked`) e `onChange` ligados a `useState`, com `e.preventDefault()` no envio. Não há `push`, `splice` ou atribuição direta em estado; usamos spread e filter para criar novos arrays. Título da aba e busca das vagas ficam dentro de `useEffect`, com array de dependências. Erros, sucesso, carregando e lista vazia são exibidos com `&&` ou ternário."

### 3.4 API com fetch (RT4)

> "O arquivo `src/services/vagasService.js` exporta `buscarVagas()` e `buscarVaga(id)`, e checa `res.ok` antes do `res.json()`. Nenhuma página chama `fetch` diretamente — todo consumo de API passa pelo serviço. As páginas usam `try/catch/finally`."

### 3.5 React Router (RT5)

> "O `main.jsx` envolve o `App` com `BrowserRouter`. O `App.jsx` define as rotas `/`, `/vagas/:id`, `/publicar` e `*` (catch-all). A página de detalhe usa `useParams`. O `Layout` usa `<Outlet />` e é o único que importa `Header` e `Footer`. Nenhum link interno usa `<a href>`, todos usam `<Link>` do `react-router`."

### 3.6 Estilização e qualidade (RT6)

> "O CSS do OpenBoard está em `src/App.css` e é aplicado com `className`. O `npm run build` e o `npm run lint` terminam sem erro. O README segue o modelo da seção 'Entrega' do trabalho."

---

## 4. Arquitetura e Decisões Técnicas (1 min)

### 4.1 Fluxo de dados

```
usuário → Home/VagaPage/CadastroPage → vagasService.js → fetch /api/vagas.json
                                      ↑
                              localStorage (vagas publicadas pelo usuário)
```

### 4.2 Gerenciamento de estado

- `useJobsContext` fornece `jobs`, `filteredJobs`, `loading`, `error`, filtros, busca e `addJob`.
- `useJobs` (hook) carrega vagas da API e mescla com vagas salvas no `localStorage`.
- `addJob` salva no `localStorage` e atualiza a lista localmente (RF8).

### 4.3 Rotas

| Rota | Componente | Descrição |
|------|------------|-----------|
| `/` | `HomePage` | Página inicial com Hero, vagas, newsletter e depoimentos |
| `/vagas/:id` | `VagaPage` | Detalhe de uma vaga específica |
| `/publicar` | `CadastroPage` | Formulário de publicação de vaga |
| `*` | `NotFoundPage` | Página 404 |

---

## 5. Regras de Negócio e Observações (1 min)

> "Não há regras de negócio complexas definidas no documento, mas o sistema implementa:
> - Os 7 campos obrigatórios do formulário de cadastro (empresa, cargo, salário, modelo, tipo, área, descrição).
> - `id` e `publicada` não aparecem no formulário; a vaga salva recebe `id = Date.now()` e `publicada = "agora"`.
> - Validação client-side em tempo real no formulário de cadastro e na newsletter."

---

## 6. Como Rodar (30 seg)

```bash
# 0. Node.js v22.22.0 ou maior
node -v

# 1. Criar o projeto (já feito)
# 2. Acessar a pasta
cd openboard-react

# 3. Instalar dependências
npm install

# 4. Executar em modo de desenvolvimento
npm run dev
```

> "Resultado esperado: o terminal mostra `Local: http://localhost:5173/` e o endereço abre a página padrão do Vite."

---

## 7. Entrega (30 seg)

> "O projeto está disponível em um repositório público no GitHub (link anexado no AVA). O README.md segue o modelo da seção 'Entrega' do trabalho, com todas as seções preenchidas: integrantes, como rodar, requisitos funcionais, apresentação e cronograma."

---

## 8. Perguntas (4 min)

> "Estamos à disposição para perguntas sobre o código, as decisões de arquitetura, os requisitos funcionais ou qualquer outra parte do trabalho."

---

## Anexo: Checklist Rápido para o Evaluador

| Item | Status |
|------|--------|
| Projeto criado com Vite + react-router | ☐ |
| Estrutura de pastas conforme especificação | ☐ |
| Home: Header, Hero, vagas + filtros, newsletter, depoimentos, footer | ☐ |
| Carregamento e erro da API (vagas.json renomeado) | ☐ |
| Newsletter: validação e confirmação | ☐ |
| Filtros por tipo e área, contador, limpar, título da aba | ☐ |
| Busca por cargo (case-insensitive, com filtros) | ☐ |
| Detalhe da vaga, navegação, 404 | ☐ |
| Cadastro: 7 campos, validação, confirmação com card | ☐ |
| Vaga publicada persiste após F5 (localStorage) | ☐ |
| `npm run build` e `npm run lint` sem erro | ☐ |
| README.md no modelo especificado | ☐ |
| Pelo menos 5 commits de cada integrante na main | ☐ |

---

**Fim da apresentação. Obrigado!**
