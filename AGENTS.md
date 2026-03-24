## Objetivo

Este repositório implementa um clone simplificado do Habitica com foco em:

- arquitetura
- clareza
- lógica de negócio consistente
- baixo acoplamento

A prioridade do projeto é:

1. arquitetura
2. lógica de negócio
3. clareza
4. interface

Estado atual do projeto:

- `/` = tela inicial
- `/game` = dashboard principal
- `/history` = histórico
- persistência local em `localStorage`
- hidratação explícita de boot para evitar flash visual
- sem backend no fluxo principal atual

---

## Regras gerais

- Não criar novas camadas arquiteturais fora da estrutura já definida.
- Não mover arquivos de pasta sem necessidade explícita.
- Não introduzir abstrações desnecessárias.
- Não transformar componentes visuais em componentes de negócio.
- Não concentrar toda a lógica dentro da store.
- Não colocar lógica de negócio em `pages/`.
- Não colocar lógica de negócio relevante dentro de `mutations`.
- Preferir mudanças pequenas, localizadas e reversíveis.

---

## Estrutura a respeitar

- `app/pages/` → roteamento e composição de tela
- `app/components/` → interface
- `app/stores/` → estado global e fonte de verdade da UI
- `app/composables/` → orquestração entre UI, store, regras e API
- `app/lib/` → regras puras e helpers de negócio
- `app/api/` → queries e mutations para acesso remoto
- `app/schemas/` → validação com Zod
- `app/types/` → tipos centrais e entidades
- `app/components/ui/` → componentes base do shadcn, sem lógica de negócio

---

## Onde cada coisa deve ir

### Se for regra pura

Colocar em `app/lib/`.

Exemplos:

- concluir tarefa
- resetar daily
- aplicar XP
- reduzir HP
- criar entrada de histórico

---

### Se depender de estado reativo, store ou integração

Colocar em `app/composables/`.

Exemplos:

- hidratar store com persistência local ou dados remotos
- executar ação de task e sincronizar estado
- verificar reset diário no ciclo atual

---

### Se for estado global consumido por múltiplas partes da UI

Colocar em `app/stores/`.

Exemplos:

- player atual
- tasks atuais
- histórico
- filtros globais

---

### Se for acesso remoto

Colocar em `app/api/<recurso>/queries.ts` ou `app/api/<recurso>/mutations.ts`.

Regras:

- `queries.ts` apenas leitura
- `mutations.ts` apenas escrita/persistência
- não colocar regra central do sistema aqui

Observação:
o projeto hoje é local-first. `app/api/` permanece como estrutura preparada, não como fluxo central do MVP atual.

---

### Se for interface

Colocar em `app/components/` ou `app/pages/`.

Regras:

- componentes exibem dados e emitem eventos
- páginas compõem a tela
- nem componentes nem páginas devem definir regra de negócio

---

## Regras de implementação

### Componentes

Componentes devem:

- receber dados prontos
- emitir ações
- manter foco visual

Componentes não devem:

- calcular progressão
- decidir recompensa
- resetar estado
- alterar múltiplas entidades diretamente

---

### Store

A store deve:

- centralizar o estado atual da UI
- expor getters e actions pequenas
- usar funções de `lib/` quando houver regra

A store não deve:

- virar depósito de toda a lógica do sistema
- duplicar regra já existente em `lib/`

---

### Composables

Composables devem:

- orquestrar fluxos
- coordenar store + lib + api
- expor ações de alto nível

Composables não devem:

- virar utilitário genérico sem responsabilidade clara
- duplicar regras puras que já podem viver em `lib/`

---

### Lib

Funções em `lib/` devem ser:

- pequenas
- previsíveis
- reutilizáveis
- independentes de Vue sempre que possível

Evitar:

- dependência de DOM
- dependência de componente
- efeito colateral desnecessário

---

## Modelo do sistema

O sistema possui três tipos principais de task:

- `todo`
- `daily`
- `habit`

Regras esperadas:

### Todo

- pode ser concluída uma vez

### Daily

- pode ser concluída por ciclo
- deve ser resetada automaticamente

### Habit

- pode receber ações positivas e negativas múltiplas vezes

Além disso, o sistema mantém:

- `name`
- `avatarType`
- `xp`
- `hp`
- `level`
- histórico de ações

Essas regras devem permanecer centralizadas e fáceis de localizar.

---

## Fluxo preferido para implementar features

Seguir, nesta ordem, sempre que fizer sentido:

1. definir ou ajustar tipos
2. definir ou ajustar schema
3. implementar regra pura em `lib/`
4. expor orquestração em composable
5. ajustar store
6. integrar query/mutation, se necessário
7. montar componente
8. integrar na página

---

## Fluxo preferido para corrigir bugs

1. localizar se o problema é de regra, estado, integração ou UI
2. corrigir primeiro na camada correta
3. evitar remendos em componente para mascarar bug estrutural
4. manter a correção mínima e clara

Quando o bug envolver flash, hidratação ou persistência:

1. verificar primeiro `app/plugins/game-persistence.client.ts`
2. verificar `isHydrating` na store
3. só depois revisar guards e renderização em páginas

---

## Estilo de código

- Preferir código explícito a código “esperto”.
- Preferir nomes diretos.
- Evitar funções longas.
- Evitar arquivos com múltiplas responsabilidades.
- Evitar duplicação de tipos e regras.
- Evitar abstrações antes da necessidade real.

---

## O que não fazer

- Não criar pasta `domain/`.
- Não reorganizar a arquitetura por preferência pessoal.
- Não introduzir padrão enterprise sem necessidade concreta.
- Não colocar regra de negócio em componente visual.
- Não resolver problema estrutural com gambiarra local.
- Não usar `any` sem necessidade real.
- Não criar helpers genéricos demais sem uso claro.

---

## Em caso de dúvida

Escolher a alternativa mais simples que:

- respeite a arquitetura existente
- preserve a clareza
- não espalhe regra pela UI
- mantenha o comportamento previsível
