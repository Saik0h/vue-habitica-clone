<script setup lang="ts">
import { Button } from "@/components/ui/button";

definePageMeta({
  layout: "default",
});

const { player, todos, dailies, habits, hasActiveGame, hydrateLocalState, resetGameState } =
  useGameState();

watchEffect(async () => {
  if (!import.meta.client || hasActiveGame.value) {
    return;
  }

  await navigateTo("/");
});

onMounted(() => {
  hydrateLocalState();
});

async function handleResetState() {
  resetGameState();
  await navigateTo("/");
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="space-y-3">
        <p class="text-accent text-xs tracking-[0.35em] uppercase">Habitica Local MVP</p>
        <h1 class="text-3xl tracking-[0.2em] uppercase sm:text-4xl">Painel do Jogo</h1>
        <p class="text-muted-foreground max-w-2xl text-sm">
          Estrutura principal do dashboard local-first do jogo.
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <Button as-child variant="outline" size="sm">
          <NuxtLink to="/history">Ver historico</NuxtLink>
        </Button>
        <Button size="sm" @click="handleResetState">Resetar demonstracao</Button>
      </div>
    </header>

    <section class="border-border bg-card rounded-md border p-6">
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article class="border-border bg-background/70 rounded-md border p-4">
          <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Jogador</p>
          <p class="mt-2 text-lg tracking-[0.12em] uppercase">
            {{ player.name || "Sem jogo ativo" }}
          </p>
        </article>

        <article class="border-border bg-background/70 rounded-md border p-4">
          <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Todos</p>
          <p class="mt-2 text-lg tracking-[0.12em] uppercase">{{ todos.length }}</p>
        </article>

        <article class="border-border bg-background/70 rounded-md border p-4">
          <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Dailies</p>
          <p class="mt-2 text-lg tracking-[0.12em] uppercase">{{ dailies.length }}</p>
        </article>

        <article class="border-border bg-background/70 rounded-md border p-4">
          <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Habits</p>
          <p class="mt-2 text-lg tracking-[0.12em] uppercase">{{ habits.length }}</p>
        </article>
      </div>
    </section>
  </div>
</template>
