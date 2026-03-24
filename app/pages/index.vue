<script setup lang="ts">
import StartScreen from "@/components/start/StartScreen.vue";

definePageMeta({
  layout: "default",
});

const { hasPersistedGame, startNewGame } = useGameState();

async function handleStart(payload: { name: string; avatarType: "male" | "female" }) {
  startNewGame(payload);
  await navigateTo("/game");
}

async function handleContinue() {
  await navigateTo("/game");
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
    <StartScreen
      :has-saved-game="hasPersistedGame"
      @start="handleStart"
      @continue="handleContinue"
    />
  </div>
</template>
