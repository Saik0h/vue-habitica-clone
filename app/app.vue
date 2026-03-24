<script setup lang="ts">
import { VueQueryDevtools } from "@tanstack/vue-query-devtools";

const gameStore = useGameStore();
</script>

<template>
  <template v-if="gameStore.isHydrating">
    <div class="bg-background text-foreground flex min-h-screen items-center justify-center px-6">
      <div class="border-border bg-card w-full max-w-md rounded-md border p-8 text-center">
        <p class="text-accent text-xs tracking-[0.35em] uppercase">Habitica Local MVP</p>
        <h1 class="mt-3 text-2xl tracking-[0.2em] uppercase">Preparando jogo</h1>
        <p class="text-muted-foreground mt-3 text-sm">
          Carregando estado local e restaurando o progresso salvo.
        </p>
      </div>
    </div>
  </template>

  <template v-else>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <VueQueryDevtools />
  </template>
</template>
