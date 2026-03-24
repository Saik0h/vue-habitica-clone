# Habit Tracker MVP

Clone simplificado do Habitica construído com Nuxt 4 e Vue 3, com foco em:

- arquitetura
- lógica de negócio
- clareza
- baixo acoplamento

A interface foi mantida simples de propósito. O objetivo principal do projeto é demonstrar uma base organizada para evoluir regras de jogo, estado e fluxo de interação sem espalhar responsabilidade pela UI.

## Visão geral

O sistema possui três tipos de task:

- `todo`: concluída uma vez
- `daily`: concluída por ciclo e resetada automaticamente
- `habit`: ações positivas e negativas múltiplas vezes

Além disso, o jogo mantém:

- perfil inicial do jogador (`name`, `avatarType`)
- progressão (`xp`, `hp`, `level`)
- histórico de ações
- persistência local em `localStorage`

Rotas atuais:

- `/` → tela inicial
- `/game` → dashboard principal
- `/history` → histórico do jogo

## Stack

- Nuxt 4
- Vue 3
- Pinia
- Zod
- Vitest
- Tailwind CSS v4
- shadcn-nuxt / reka-ui
- TanStack Vue Query
- Axios

Observação importante:
o MVP atual é `local-first`. A estrutura de `api/`, Vue Query e Axios existe como base para evolução futura, mas o fluxo principal do jogo hoje não depende de backend.

## Arquitetura

O projeto segue uma separação explícita de responsabilidades:

- `app/pages/` → composição de tela e navegação
- `app/components/` → interface e emissão de eventos
- `app/stores/` → estado global e fonte de verdade da UI
- `app/composables/` → orquestração entre UI, store e regras
- `app/lib/` → regras puras de negócio
- `app/schemas/` → validação com Zod
- `app/plugins/` → infraestrutura transversal, como persistência local
- `app/types/` → tipos centrais e entidades

Princípios seguidos no MVP:

- não colocar lógica de negócio em páginas
- não colocar lógica de negócio em componentes visuais
- não concentrar tudo na store
- manter regras puras pequenas e testáveis
- preferir soluções simples a abstrações prematuras

Mais detalhes em [ARCHITECTURE.md](./ARCHITECTURE.md).

## Funcionalidades implementadas

- fluxo inicial com escolha de nome e avatar
- opção de continuar jogo salvo ou iniciar novo jogo
- tela de boot durante hidratação inicial
- dashboard com status do jogador
- avatar visual no resumo do jogador
- conclusão de `todo`
- conclusão de `daily`
- ações positivas e negativas em `habit`
- CRUD de `todo`
- CRUD de `daily`
- CRUD de `habit`
- create/edit por modal
- reset automático de `daily` por dia
- recuperação de HP ao subir de nível
- histórico de ações do jogo
- persistência local automática
- guards de navegação para evitar acesso a telas sem jogo ativo

## Fluxo do jogo

### Entrada

Na tela inicial:

- se existir save válido, o usuário pode continuar o jogo ou começar um novo
- se não existir save válido, o usuário precisa informar nome e escolher avatar para começar

### Novo jogo

Ao iniciar um novo jogo:

- o estado atual é reiniciado
- o perfil do jogador é criado com `name` e `avatarType`
- o app segue para `/game`

### Dashboard

No dashboard:

- o jogador vê `xp`, `hp` e `level`
- cada tipo de task aparece em sua própria lista
- `todo`, `daily` e `habit` possuem CRUD independente
- ações de gameplay atualizam estado e histórico

### Histórico

Em `/history`:

- o app exibe os eventos já registrados no estado atual
- a tela é apenas de apresentação

## Persistência local

A persistência é feita em `localStorage` por um plugin client-only:

- arquivo: [`app/plugins/game-persistence.client.ts`](./app/plugins/game-persistence.client.ts)

O que é persistido:

- `player`
- `tasks`
- `history`

Comportamento atual:

- o estado é reidratado ao abrir o app
- existe um estado explícito de hidratação de boot para evitar flash do estado padrão
- alterações relevantes são salvas automaticamente
- o payload persistido possui `version`
- saves inválidos ou incompletos não contam como jogo ativo

A store continua sendo a fonte de verdade da UI. A persistência apenas salva e reidrata esse estado.

## Testes

Os testes atuais cobrem apenas regras puras de negócio em `app/lib/`:

- [`app/lib/task.ts`](./app/lib/task.ts)
- [`app/lib/player.ts`](./app/lib/player.ts)
- [`app/lib/history.ts`](./app/lib/history.ts)

Arquivos de teste:

- [`test/unit/task.test.ts`](./test/unit/task.test.ts)
- [`test/unit/player.test.ts`](./test/unit/player.test.ts)
- [`test/unit/history.test.ts`](./test/unit/history.test.ts)

Cobertura atual inclui:

- casos felizes
- casos defensivos
- tipos inválidos quando aplicável
- CRUD e ações principais de task
- cálculo de XP, HP e level
- criação de histórico

## Como rodar o projeto

Instale as dependências:

```bash
bun install
```

Inicie o ambiente de desenvolvimento:

```bash
bun run dev
```

Outros comandos úteis:

```bash
bun run build
bun run preview
bun run typecheck
```

## Como rodar os testes

Rodar a suíte unitária:

```bash
bun run test:unit
```

Rodar Vitest em modo geral:

```bash
bun run test
```

Rodar testes em watch:

```bash
bun run test:watch
```

## Decisões técnicas importantes

- O modelo usa uma única entidade `Task` com discriminador `type`, mantendo o MVP simples.
- Recompensas e punições não ficam nas funções puras de task; elas são orquestradas em composables.
- A store guarda estado e atualizações pequenas, sem assumir o papel de camada de domínio.
- Os formulários de `todo`, `daily` e `habit` são separados de propósito; não existe formulário universal de task no MVP.
- A persistência local foi isolada em plugin para evitar leitura direta de `localStorage` nas páginas.
- Guards de navegação protegem `/game` e `/history` quando não existe jogo ativo.

## Limitações atuais do MVP

- não há backend
- não há autenticação
- não há sincronização entre dispositivos
- não há criação de conta ou múltiplos perfis
- não há inventário, classes, equipamentos ou sistema avançado de progressão
- não há filtros, ordenação avançada ou organização complexa de tasks
- create/edit/delete de tasks não geram histórico específico de cadastro
- os testes atuais cobrem apenas regras puras, não componentes, páginas, store ou composables

## Documentação complementar

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [STYLEGUIDE_NUXT.md](./STYLEGUIDE_NUXT.md)
- [AGENTS.md](./AGENTS.md)
