# Tasks — OpenBoard React

Priorização por **ICE Score** = Impacto × Confiança × Facilidade (cada critério de 1 a 10).

| #   | Categoria      | RF             | Tarefa                                                                                                                                                   |                 Impacto                 | Confiança | Facilidade |   ICE   | Status  |
| --- | -------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------: | :-------: | :--------: | :-----: | ------- | --- |
| T01 | Responsividade | RF1            | **`JobDetailCard`: trocar `p-8` fixo por `p-5 sm:p-8`** nos dois cards internos                                                                          |                    9                    |    10     |     9      | **810** | [x]     |
| T02 | Responsividade | RF1            | **`JobDetailCard`: adicionar `flex-col sm:flex-row`** no bloco avatar + título para evitar aperto em 375px                                               |                    9                    |    10     |     9      | **810** | [x]     |
| T03 | Requisito      | RF2b           | **Exibir mensagem de erro na lista** quando `vagas.json` falha — consumir `error` do contexto em `Jobs.tsx` e renderizar bloco de erro no lugar da lista |                   10                    |    10     |     8      | **800** | [x]     |
| T04 | Requisito      | RF4g           | **Atualizar `document.title`** com `N vagas \| OpenBoard` a cada mudança de `filteredJobs.length` via `useEffect` em `Jobs.tsx`                          |                   10                    |    10     |     8      | **800** | [x]     |
| T05 | Responsividade | RF1            | **`JobDetail` (page): trocar `p-8` por `p-5 sm:p-8`** nos cards da página de detalhe da vaga                                                             |                    8                    |    10     |     9      | **720** | [x]     |
| T06 | Responsividade | RF1            | **`JobDetail` (page): adicionar `flex-col sm:flex-row`** no cabeçalho da vaga (avatar + título)                                                          |                    8                    |    10     |     9      | **720** | [x]     |
| T07 | Requisito      | RF2a           | **Exibir spinner/skeleton durante loading** — adicionar estado de carregamento visual em `Jobs.tsx` enquanto `loading === true`                          |                    9                    |    10     |     8      | **720** | [x]     |
| T08 | Responsividade | RF1            | **`PublishJobForm`: adicionar `w-full sm:w-auto`** no botão de submit para ocupar largura total em mobile                                                |                    6                    |     9     |     10     | **540** | [x]     |
| T09 | Responsividade | RF1            | **`JobDetailCard` + `PublishJobSuccess`: remover double padding** — retirar `px-4 sm:px-6 lg:px-8` do `JobDetailCard` já que o wrapper já aplica padding |                    7                    |     9     |     8      | **504** | [x]     |
| T10 | Responsividade | RF1            | **`PublishJobSuccess`: trocar `m-8` por `my-8`** para remover margens laterais inconsistentes com o padrão `px-4` do app                                 |                    5                    |     8     |     9      | **360** | [x]     |
| T11 | Requisito      | RF7a           | **Avaliar rota `/publish` vs `/publicar`** — o enunciado cita `/publicar`; se necessário, trocar a rota em `App.tsx` e todos os `<Link to="/publish">`   |                    7                    |     7     |     7      | **343** | [x]     |
| T12 | Responsividade | RF1            | **`PublishJob`: alinhar `<p>` do header** — remover `mx-auto` do parágrafo ou mudar `text-start` para `text-center` no `<header>`                        |                    4                    |     7     |     9      | **252** | [x]     |
| T13 | Responsividade | RF1            | **`Header`: encurtar texto do botão em mobile** — exibir "Publicar" em mobile e "Publicar vaga R$ 299" em sm+ via `hidden` / `sm:inline`                 |                    5                    |     6     |     7      | **210** | [x]     |
|     | T14            | Responsividade |                                                                                                                                                          | **Transformar projeto em mobile-first** |     6     |     8      |    4    | **192** | [x] |
| T15 | Responsividade | RF1            | **`JobFiltersSidebar`: condicionar `sticky`** — trocar `sticky top-20` por `lg:sticky lg:top-20` pois em mobile (1 coluna) o sticky não tem efeito útil  |                    2                    |     9     |     9      | **162** | [x]     |

---

## Legenda ICE

| Critério       | O que avalia                                                                  |
| -------------- | ----------------------------------------------------------------------------- |
| **Impacto**    | Quanto o problema afeta a nota ou a experiência do usuário                    |
| **Confiança**  | Certeza de que o problema existe e que a correção resolve                     |
| **Facilidade** | Quão simples é implementar (10 = mudança de 1 classe, 1 = refatoração grande) |

> ICE Score = Impacto × Confiança × Facilidade. Ordem decrescente = prioridade de execução.
