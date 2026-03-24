<script setup lang="ts">
import type { HistoryEntry } from "@/types/entities";

defineProps<{
  entries: HistoryEntry[];
}>();
</script>

<template>
  <section class="border-border bg-card rounded-md border p-4">
    <div class="mb-4 flex items-center justify-between gap-3">
      <div>
        <p class="text-muted-foreground text-xs tracking-[0.3em] uppercase">Historico</p>
        <h2 class="text-lg tracking-[0.18em] uppercase">Registro de Eventos</h2>
      </div>
      <p class="text-muted-foreground text-xs">{{ entries.length }} eventos</p>
    </div>

    <div v-if="entries.length === 0" class="border-border bg-background/70 rounded-md border p-6">
      <p class="text-muted-foreground text-sm">Nenhum evento registrado no momento.</p>
    </div>

    <div v-else class="space-y-3">
      <article
        v-for="entry in entries"
        :key="entry.id"
        class="border-border bg-background/70 rounded-md border p-4"
      >
        <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <div>
            <p class="text-muted-foreground text-[10px] tracking-[0.28em] uppercase">Acao</p>
            <p class="mt-1 text-sm tracking-[0.08em]">{{ entry.action }}</p>
          </div>

          <div>
            <p class="text-muted-foreground text-[10px] tracking-[0.28em] uppercase">Task ID</p>
            <p class="mt-1 text-sm break-all">{{ entry.taskId ?? "Sem task" }}</p>
          </div>

          <div>
            <p class="text-muted-foreground text-[10px] tracking-[0.28em] uppercase">Delta XP</p>
            <p class="mt-1 text-sm">{{ entry.deltaXp }}</p>
          </div>

          <div>
            <p class="text-muted-foreground text-[10px] tracking-[0.28em] uppercase">Delta HP</p>
            <p class="mt-1 text-sm">{{ entry.deltaHp }}</p>
          </div>

          <div>
            <p class="text-muted-foreground text-[10px] tracking-[0.28em] uppercase">Criado Em</p>
            <p class="mt-1 text-sm break-all">{{ entry.createdAt }}</p>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
