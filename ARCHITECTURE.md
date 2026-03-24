# Arquitetura

## Objetivo do projeto

Este projeto implementa um clone simplificado do Habitica com foco em:

- arquitetura
- lógica de negócio
- clareza
- baixo acoplamento

Prioridade atual:

1. arquitetura
2. lógica de negócio
3. clareza
4. interface

O MVP é `local-first` e hoje não depende de backend para o fluxo principal.

---

## Stack

| Camada           | Tecnologia                                      |
| ---------------- | ----------------------------------------------- |
| Framework        | Nuxt 4                                          |
| UI               | Vue 3 + Tailwind CSS v4 + shadcn-nuxt / reka-ui |
| Estado global    | Pinia                                           |
| Validação        | Zod                                             |
| Testes unitários | Vitest                                          |
| Infra preparada  | TanStack Vue Query + Axios                      |

Observação:
Vue Query e Axios permanecem no projeto como infraestrutura preparada para evolução futura, mas o estado atual do jogo é local.

---

## Estrutura atual

```txt
app/
├── app.vue
├── assets/
│   └── css/
│       └── main.css
├── components/
│   ├── history/
│   ├── player/
│   ├── start/
│   ├── task/
│   └── ui/
├── composables/
│   ├── useDailyReset.ts
│   ├── useGameState.ts
│   ├── useHistory.ts
│   └── useTaskActions.ts
├── constants/
│   └── game.ts
├── layouts/
│   └── default.vue
├── lib/
│   ├── history.ts
│   ├── player.ts
│   └── task.ts
├── pages/
│   ├── index.vue
│   ├── game.vue
│   └── history.vue
├── plugins/
│   ├── axios.ts
│   ├── game-persistence.client.ts
│   └── vue-query.ts
├── schemas/
│   ├── todo.ts
│   ├── daily.ts
│   └── habit.ts
├── stores/
│   └── game.ts
├── types/
│   └── entities.ts
└── utils/
    └── css.ts
```

---

## Separação de responsabilidades

- `app/pages/` → composição de tela, navegação e guards mínimos de rota
- `app/components/` → interface, formulários e interação visual
- `app/stores/` → estado global e fonte de verdade da UI
- `app/composables/` → orquestração entre UI, store, regras e persistência
- `app/lib/` → regras puras de negócio
- `app/schemas/` → validação de entrada com Zod
- `app/plugins/` → infraestrutura transversal
- `app/types/` → entidades centrais

Regras centrais:

- páginas não definem regra de negócio
- componentes não definem regra de negócio
- store não concentra toda a lógica do sistema
- composables coordenam fluxos
- `lib/` concentra regras puras e testáveis

---

## Rotas atuais

- `/` → tela inicial
- `/game` → dashboard principal
- `/history` → histórico do jogo

Guardas de rota:

- `/game` exige jogo ativo
- `/history` exige jogo ativo
- páginas protegidas só renderizam conteúdo real quando:
  - `isHydrating === false`
  - `hasActiveGame === true`

Isso evita flash visual antes do redirecionamento e antes da reidratação do estado persistido.

---

## Modelo do sistema

### Tasks

O sistema usa uma única entidade `Task` com discriminador `type`.

Tipos suportados:

- `todo`
- `daily`
- `habit`

Regras resumidas:

- `todo` pode ser concluída uma vez
- `daily` pode ser concluída por ciclo e é resetada automaticamente
- `habit` aceita ações positivas e negativas múltiplas vezes

### Player

O jogador mantém:

- `name`
- `avatarType` (`male` ou `female`)
- `xp`
- `hp`
- `level`
- `lastDailyResetAt`

Regras atuais:

- ganho de XP acontece nas ações de jogo
- perda de HP acontece em ação negativa de `habit`
- subir de nível recupera HP

### History

O histórico registra eventos de jogo, incluindo:

- ação
- `taskId`, quando aplicável
- `deltaXp`
- `deltaHp`
- `createdAt`

---

## Camadas principais

### Store

Arquivo principal:

- `app/stores/game.ts`

Responsabilidades:

- manter `player`, `tasks`, `history`
- manter `isHydrating`
- expor getters derivados por tipo de task
- aplicar updates pequenas e explícitas no estado

Não deve:

- concentrar regra complexa de domínio
- duplicar regra que já existe em `app/lib/`

### Composables

Arquivos principais:

- `app/composables/useGameState.ts`
- `app/composables/useTaskActions.ts`
- `app/composables/useDailyReset.ts`
- `app/composables/useHistory.ts`

Responsabilidades:

- expor estado consolidado para a UI
- iniciar novo jogo
- aplicar ações de task
- executar reset diário
- registrar histórico
- coordenar store e regras puras

### Lib

Arquivos principais:

- `app/lib/task.ts`
- `app/lib/player.ts`
- `app/lib/history.ts`

Responsabilidades:

- CRUD puro de `todo`, `daily` e `habit`
- conclusão de tasks e aplicação de ações de habit
- reset de dailies
- cálculo de XP, HP e level
- criação de histórico

Funções em `lib/` devem ser:

- pequenas
- previsíveis
- sem dependência de Vue
- fáceis de testar

### Schemas

Arquivos:

- `app/schemas/todo.ts`
- `app/schemas/daily.ts`
- `app/schemas/habit.ts`

Responsabilidades:

- validar entradas de create/edit
- manter shape coerente entre formulário e dados

### Plugins

Arquivos:

- `app/plugins/game-persistence.client.ts`
- `app/plugins/vue-query.ts`
- `app/plugins/axios.ts`

Responsabilidades atuais:

- persistir e reidratar estado local
- marcar boot de hidratação para evitar flash
- manter infraestrutura preparada para integração remota futura

---

## Fluxo principal do jogo

### Entrada

Na rota `/`:

- se houver save válido, o usuário pode continuar ou iniciar novo jogo
- se não houver save válido, o usuário deve informar nome e avatar

### Novo jogo

Ao iniciar:

- o estado é reiniciado
- o perfil do jogador é criado
- o app navega para `/game`

### Dashboard

Em `/game`:

- o jogador vê seu resumo (`xp`, `hp`, `level`, avatar)
- `todo`, `daily` e `habit` aparecem em listas separadas
- create/edit acontecem por modal
- ações de gameplay atualizam store e histórico

### Histórico

Em `/history`:

- a UI só apresenta os eventos já registrados
- não recalcula nem corrige estado

---

## Persistência local

A persistência atual é feita em `localStorage` via plugin client-only.

Comportamento:

- reidrata `player`, `tasks` e `history`
- salva automaticamente após mudanças relevantes
- usa `version` no payload
- ignora saves inválidos
- não considera save sem perfil ativo como jogo válido

Para evitar flash visual:

- a store inicia com `isHydrating = true`
- o plugin encerra a hidratação explicitamente
- `app/app.vue` mostra uma tela neutra até o boot terminar

---

## Testes

Os testes atuais cobrem apenas regras puras:

- `app/lib/task.ts`
- `app/lib/player.ts`
- `app/lib/history.ts`

Arquivos:

- `test/unit/task.test.ts`
- `test/unit/player.test.ts`
- `test/unit/history.test.ts`

Não há, neste momento:

- testes de componentes
- testes de páginas
- testes de store
- testes de composables

---

## Decisões importantes

- uma única entidade `Task` com discriminador `type`
- formulários separados por tipo, sem formulário universal
- regras puras em `lib/`, não em componentes
- persistência local isolada em plugin
- guards mínimos nas rotas protegidas
- solução de hidratação explícita para evitar render prematuro
