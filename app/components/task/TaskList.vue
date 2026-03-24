<script setup lang="ts">
import { Button } from "@/components/ui/button";
import type { Task } from "@/types/entities";
import TaskActions from "@/components/task/TaskActions.vue";

defineProps<{
  title: string;
  tasks: Task[];
}>();

const emit = defineEmits<{
  complete: [taskId: string];
  habitUp: [taskId: string];
  habitDown: [taskId: string];
  editTodo: [taskId: string];
  deleteTodo: [taskId: string];
  editDaily: [taskId: string];
  deleteDaily: [taskId: string];
  editHabit: [taskId: string];
  deleteHabit: [taskId: string];
}>();

function resolveMeta(task: Task) {
  if (task.type === "daily") {
    return `Sequencia ${task.streak}`;
  }

  if (task.type === "habit") {
    return `+${task.positiveCount} / -${task.negativeCount}`;
  }

  return task.completed ? "Concluida" : "Pendente";
}
</script>

<template>
  <section class="border-border bg-card rounded-md border p-4">
    <div class="mb-4 flex items-center justify-between gap-3">
      <div>
        <p class="text-muted-foreground text-xs tracking-[0.3em] uppercase">Tarefas</p>
        <h2 class="text-lg tracking-[0.18em] uppercase">{{ title }}</h2>
      </div>
      <p class="text-muted-foreground text-xs">{{ tasks.length }} itens</p>
    </div>

    <div class="space-y-3">
      <article
        v-for="task in tasks"
        :key="task.id"
        class="border-border bg-background/70 rounded-md border p-4"
      >
        <div class="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-muted-foreground text-xs tracking-[0.3em] uppercase">
                {{ task.type }}
              </span>
              <span
                class="rounded border border-current px-2 py-0.5 text-[10px] tracking-[0.25em] uppercase"
                :class="task.completed ? 'text-primary' : 'text-muted-foreground'"
              >
                {{ task.completed ? "feita" : "aberta" }}
              </span>
            </div>

            <h3 class="text-base tracking-[0.08em]">{{ task.title }}</h3>
            <p v-if="task.notes" class="text-muted-foreground text-sm">{{ task.notes }}</p>
          </div>

          <p class="text-muted-foreground text-xs tracking-[0.2em] uppercase">
            {{ resolveMeta(task) }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <TaskActions
            :task="task"
            @complete="emit('complete', task.id)"
            @habit-up="emit('habitUp', task.id)"
            @habit-down="emit('habitDown', task.id)"
          />

          <Button
            v-if="task.type === 'todo'"
            size="sm"
            variant="outline"
            @click="emit('editTodo', task.id)"
          >
            Editar
          </Button>

          <Button
            v-if="task.type === 'todo'"
            size="sm"
            variant="destructive"
            @click="emit('deleteTodo', task.id)"
          >
            Excluir
          </Button>

          <Button
            v-if="task.type === 'daily'"
            size="sm"
            variant="outline"
            @click="emit('editDaily', task.id)"
          >
            Editar
          </Button>

          <Button
            v-if="task.type === 'daily'"
            size="sm"
            variant="destructive"
            @click="emit('deleteDaily', task.id)"
          >
            Excluir
          </Button>

          <Button
            v-if="task.type === 'habit'"
            size="sm"
            variant="outline"
            @click="emit('editHabit', task.id)"
          >
            Editar
          </Button>

          <Button
            v-if="task.type === 'habit'"
            size="sm"
            variant="destructive"
            @click="emit('deleteHabit', task.id)"
          >
            Excluir
          </Button>
        </div>
      </article>

      <p v-if="tasks.length === 0" class="text-muted-foreground py-6 text-sm">
        Nenhuma task nesta lista.
      </p>
    </div>
  </section>
</template>
