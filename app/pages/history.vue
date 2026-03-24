<script setup lang="ts">
import HistoryList from "@/components/history/HistoryList.vue";
import { Button } from "@/components/ui/button";

definePageMeta({
  layout: "default",
});

const { history, hasActiveGame, isHydrating } = useGameState();
const canRenderProtectedPage = computed(() => !isHydrating.value && hasActiveGame.value);

watchEffect(async () => {
  if (!import.meta.client || isHydrating.value || hasActiveGame.value) {
    return;
  }

  await navigateTo("/");
});
</script>

<template>
  <div
    v-if="canRenderProtectedPage"
    class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8"
  >
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="space-y-3">
        <p class="text-accent text-xs tracking-[0.35em] uppercase">Habitica Local MVP</p>
        <h1 class="text-3xl tracking-[0.2em] uppercase sm:text-4xl">Historico</h1>
        <p class="text-muted-foreground max-w-2xl text-sm">
          Visualizacao simples dos eventos ja registrados no estado atual do jogo.
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <Button as-child variant="outline" size="sm">
          <NuxtLink to="/game">Voltar ao painel</NuxtLink>
        </Button>
      </div>
    </header>

    <HistoryList :entries="history" />
  </div>
</template>
