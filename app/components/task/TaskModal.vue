<script setup lang="ts">
import { Button } from "@/components/ui/button";

defineProps<{
  open: boolean;
  title: string;
  description: string;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-xl space-y-4">
        <div class="border-border bg-card rounded-md border p-4">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <p class="text-muted-foreground text-xs tracking-[0.28em] uppercase">Editor</p>
              <h2 class="text-lg tracking-[0.18em] uppercase">{{ title }}</h2>
              <p class="text-muted-foreground text-sm">{{ description }}</p>
            </div>

            <Button variant="outline" size="sm" @click="emit('close')">Fechar</Button>
          </div>
        </div>

        <slot />
      </div>
    </div>
  </Teleport>
</template>
