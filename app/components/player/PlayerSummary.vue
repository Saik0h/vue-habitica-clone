<script setup lang="ts">
import type { Player } from "@/types/entities";

const props = defineProps<{
  player: Player;
}>();

const statusItems = computed(() => [
  { label: "XP", value: String(props.player.xp), tone: "text-primary" },
  { label: "HP", value: String(props.player.hp), tone: "text-secondary" },
  { label: "NIVEL", value: String(props.player.level), tone: "text-accent" },
]);
</script>

<template>
  <section class="border-border bg-card scanlines rounded-md border p-4">
    <div class="mb-4 flex items-center justify-between gap-3">
      <div>
        <p class="text-muted-foreground text-xs tracking-[0.3em] uppercase">Status do Jogador</p>
        <h2 class="text-lg tracking-[0.2em] uppercase">
          {{ props.player.name || "Resumo Atual" }}
        </h2>
        <p v-if="props.player.avatarType" class="text-muted-foreground mt-1 text-xs uppercase">
          Avatar {{ props.player.avatarType === "female" ? "feminino" : "masculino" }}
        </p>
      </div>

      <p class="text-muted-foreground text-xs">
        Ultimo reset:
        {{
          props.player.lastDailyResetAt
            ? new Date(props.player.lastDailyResetAt).toLocaleString()
            : "N/A"
        }}
      </p>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <article
        v-for="item in statusItems"
        :key="item.label"
        class="border-border bg-background/70 rounded-md border px-4 py-3"
      >
        <p class="text-muted-foreground text-xs tracking-[0.3em] uppercase">{{ item.label }}</p>
        <p :class="['mt-2 text-2xl tracking-[0.16em] uppercase', item.tone]">{{ item.value }}</p>
      </article>
    </div>
  </section>
</template>
