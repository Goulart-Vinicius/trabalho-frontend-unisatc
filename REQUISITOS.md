# Documento de Requisitos — OpenBoard React

## Informações do Projeto

| Campo       | Valor                     |
| ----------- | ------------------------- |
| Projeto     | OpenBoard em React        |
| Disciplina  | Desenvolvimento Front-end |
| Instituição | UniSatc                   |
| Avaliação   | Trabalho Final (N3)       |
| Data        |                           |

---

## Integrantes

| Nome | GitHub |
| ---- | ------ |
|      |        |
|      |        |

---

## Requisitos Funcionais

### RF1 — Home do OpenBoard `0,5 pt`

**Descrição:** A página inicial deve apresentar os componentes na ordem correta e ser responsiva em dispositivos móveis.

| ID   | Critério de aceitação                                                                                                         |
| ---- | ----------------------------------------------------------------------------------------------------------------------------- |
| RF1a | A home exibe, nesta ordem: Header → Hero → lista de vagas com filtros ao lado → Newsletter → Depoimentos → Footer             |
| RF1b | No modo dispositivo do DevTools com 375 px de largura, não há rolagem horizontal e nenhum elemento ultrapassa a borda direita |

---

### RF2 — Vagas vindas da API `0,5 pt`

**Descrição:** As vagas devem ser carregadas de forma assíncrona a partir de `vagas.json`, com feedback visual de carregamento e tratamento de erro.

| ID   | Critério de aceitação                                                                                                        |
| ---- | ---------------------------------------------------------------------------------------------------------------------------- |
| RF2a | Ao abrir a home aparece um texto de carregamento e, em seguida, a lista de vagas é exibida                                   |
| RF2b | Com o arquivo `vagas.json` renomeado, aparece uma mensagem de erro no lugar da lista e o restante da página continua visível |

---

### RF3 — Newsletter `0,5 pt`

**Descrição:** O formulário de newsletter deve validar o e-mail no lado do cliente e exibir feedback sem recarregar a página.

| ID   | Critério de aceitação                                                                                                       |
| ---- | --------------------------------------------------------------------------------------------------------------------------- |
| RF3a | Ao digitar `abc` e clicar em Assinar, uma mensagem de erro é exibida sem recarregar a página                                |
| RF3b | Ao digitar `ana@mail.com` e clicar em Assinar, o formulário desaparece e uma mensagem de confirmação com o e-mail é exibida |

---

### RF4 — Filtros e título da aba `1,0 pt`

**Descrição:** Os filtros de tipo e área devem funcionar de forma combinada, com contador dinâmico, estado vazio e reflexo no título da aba do navegador.

| ID   | Critério de aceitação                                                                                       |
| ---- | ----------------------------------------------------------------------------------------------------------- |
| RF4a | Marcar **Estágio** exibe apenas vagas do tipo Estágio                                                       |
| RF4b | Marcar **Estágio + Efetivo** exibe vagas dos dois tipos                                                     |
| RF4c | Marcar **Estágio + Design** exibe apenas vagas que são simultaneamente Estágio e da área Design             |
| RF4d | O contador "X vagas" acompanha os filtros ativos em tempo real                                              |
| RF4e | Sem resultados, exibe a mensagem "Nenhuma vaga encontrada"                                                  |
| RF4f | Clicar em "Limpar" desmarca todos os filtros e a lista volta completa                                       |
| RF4g | O título da aba exibe `N vagas \| OpenBoard`, com N igual ao contador, atualizando a cada mudança de filtro |

---

### RF5 — Busca por cargo `0,5 pt`

**Descrição:** O campo de busca deve filtrar vagas pelo cargo em tempo real, com busca case-insensitive e compatível com os filtros ativos.

| ID   | Critério de aceitação                                                                                  |
| ---- | ------------------------------------------------------------------------------------------------------ |
| RF5a | Digitar `design` exibe apenas vagas que contenham "design" no cargo, atualizando a cada letra digitada |
| RF5b | Digitar `DESIGN` retorna o mesmo resultado que `design` (busca case-insensitive)                       |
| RF5c | A busca por cargo funciona em conjunto com os filtros de tipo e área simultaneamente                   |

---

### RF6 — Detalhe da vaga e navegação `0,5 pt`

**Descrição:** Clicar em uma vaga deve abrir sua página de detalhe via roteamento client-side, com tratamento de rotas inválidas.

| ID   | Critério de aceitação                                                                                                                                    |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RF6a | Clicar em "Ver vaga" abre `/vagas/<id>` sem recarregar a página, exibindo empresa, cargo, salário, modalidade, descrição e o link "Voltar para as vagas" |
| RF6b | Acessar `/vagas/999` exibe uma mensagem de vaga não encontrada                                                                                           |
| RF6c | Acessar qualquer rota inexistente exibe a página 404 com um link para `/`                                                                                |

---

### RF7 — Cadastro de vaga `1,0 pt`

**Descrição:** A página de publicação deve exibir um formulário com validação client-side e, após envio válido, apresentar confirmação com card da vaga.

| ID   | Critério de aceitação                                                                                                                           |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| RF7a | Clicar em "Publicar vaga" no Header abre a rota `/publicar` sem recarregar a página                                                             |
| RF7b | A página exibe os 7 campos definidos na seção Dados da API                                                                                      |
| RF7c | Enviar com qualquer campo vazio exibe mensagem de erro, não envia o formulário e mantém os dados já digitados                                   |
| RF7d | Enviar com todos os campos preenchidos: o formulário desaparece e são exibidos a confirmação, um card com os dados digitados e um link para `/` |

---

### RF8 — Vaga cadastrada fica salva `0,5 pt`

**Descrição:** A vaga cadastrada deve persistir na listagem da home, inclusive após recarregar a página.

| ID   | Critério de aceitação                                                                   |
| ---- | --------------------------------------------------------------------------------------- |
| RF8a | Após cadastrar, a nova vaga aparece na lista da home junto com as vagas do `vagas.json` |
| RF8b | A vaga continua na lista após recarregar a página (F5)                                  |

---

## Requisitos Não Funcionais

| ID   | Descrição | Categoria |
| ---- | --------- | --------- |
| RNF1 |           |           |
| RNF2 |           |           |
| RNF3 |           |           |

---

## Regras de Negócio

| ID  | Descrição |
| --- | --------- |
| RN1 |           |
| RN2 |           |

---

## Histórico de Revisões

| Versão | Data       | Descrição                                       | Autor |
| ------ | ---------- | ----------------------------------------------- | ----- |
| 1.0    | 2026-11-30 | Criação do documento e preenchimento de RF1–RF5 |       |
