<script setup lang="ts">
import { Button } from "@/components/ui/button";
import type { Task } from "@/types/entities";

const props = defineProps<{
  task: Task;
}>();

const emit = defineEmits<{
  complete: [];
  habitUp: [];
  habitDown: [];
}>();

const isTodoOrDaily = computed(() => props.task.type === "todo" || props.task.type === "daily");
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Button v-if="isTodoOrDaily" size="sm" :disabled="task.completed" @click="emit('complete')">
      {{ task.completed ? "Concluida" : "Concluir" }}
    </Button>

    <template v-if="task.type === 'habit'">
      <Button size="sm" @click="emit('habitUp')">+ Acao boa</Button>
      <Button size="sm" variant="outline" @click="emit('habitDown')">- Acao ruim</Button>
    </template>
  </div>
</template>
