# Tasks — OpenBoard React

Priorização por **ICE Score** = Impacto × Confiança × Facilidade (cada critério de 1 a 10).

---

## Responsividade

| #   | Tarefa                                                                                                                                                   | Impacto | Confiança | Facilidade |   ICE   | Status |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | :-----: | :-------: | :--------: | :-----: | ------ |
| T01 | **`JobDetailCard`: trocar `p-8` fixo por `p-5 sm:p-8`** nos dois cards internos                                                                          |    9    |    10     |     9      | **810** | [ ]    |
| T02 | **`JobDetailCard`: adicionar `flex-col sm:flex-row`** no bloco avatar + título para evitar aperto em 375px                                               |    9    |    10     |     9      | **810** | [ ]    |
| T03 | **`JobDetail` (page): trocar `p-8` por `p-5 sm:p-8`** nos cards da página de detalhe da vaga                                                             |    8    |    10     |     9      | **720** | [ ]    |
| T04 | **`JobDetail` (page): adicionar `flex-col sm:flex-row`** no cabeçalho da vaga (avatar + título)                                                          |    8    |    10     |     9      | **720** | [ ]    |
| T05 | **`PublishJobForm`: adicionar `w-full sm:w-auto`** no botão de submit para ocupar largura total em mobile                                                |    6    |     9     |     10     | **540** | [ ]    |
| T06 | **`JobDetailCard` + `PublishJobSuccess`: remover double padding** — retirar `px-4 sm:px-6 lg:px-8` do `JobDetailCard` já que o wrapper já aplica padding |    7    |     9     |     8      | **504** | [ ]    |
| T07 | **`PublishJobSuccess`: trocar `m-8` por `my-8`** para remover margens laterais inconsistentes com o padrão `px-4` do app                                 |    5    |     8     |     9      | **360** | [ ]    |
| T08 | **`PublishJob`: alinhar `<p>` do header** — remover `mx-auto` do parágrafo ou mudar `text-start` para `text-center` no `<header>`                        |    4    |     7     |     9      | **252** | [ ]    |
| T09 | **`Header`: encurtar texto do botão em mobile** — exibir "Publicar" em mobile e "Publicar vaga R$ 299" em sm+ via `hidden` / `sm:inline`                 |    5    |     6     |     7      | **210** | [ ]    |
| T10 | **`JobFiltersSidebar`: condicionar `sticky`** — trocar `sticky top-20` por `lg:sticky lg:top-20` pois em mobile (1 coluna) o sticky não tem efeito útil  |    2    |     9     |     9      | **162** | [ ]    |

---

## Legenda ICE

| Critério       | O que avalia                                                                  |
| -------------- | ----------------------------------------------------------------------------- |
| **Impacto**    | Quanto o problema afeta a experiência do usuário em mobile                    |
| **Confiança**  | Certeza de que o problema existe e que a correção resolve                     |
| **Facilidade** | Quão simples é implementar (10 = mudança de 1 classe, 1 = refatoração grande) |

> ICE Score = Impacto × Confiança × Facilidade. Ordem decrescente = prioridade de execução.
