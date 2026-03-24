<script setup lang="ts">
import DailyForm from "@/components/task/DailyForm.vue";
import HabitForm from "@/components/task/HabitForm.vue";
import PlayerSummary from "@/components/player/PlayerSummary.vue";
import TaskModal from "@/components/task/TaskModal.vue";
import TaskList from "@/components/task/TaskList.vue";
import TodoForm from "@/components/task/TodoForm.vue";
import { Button } from "@/components/ui/button";

definePageMeta({
  layout: "default",
});

const {
  player,
  todos,
  dailies,
  habits,
  hasActiveGame,
  isHydrating,
  hydrateLocalState,
  resetGameState,
} = useGameState();
const {
  createDailyTask,
  createHabitTask,
  createTodoTask,
  editDailyTask,
  editHabitTask,
  editTodoTask,
  deleteDailyTask,
  deleteHabitTask,
  deleteTodoTask,
  completeTodoTask,
  completeDailyTask,
  applyHabitUpAction,
  applyHabitDownAction,
} = useTaskActions();

const editingTodoId = ref<string | null>(null);
const editingTodo = computed(
  () => todos.value.find((task) => task.id === editingTodoId.value) ?? null,
);
const editingDailyId = ref<string | null>(null);
const editingDaily = computed(
  () => dailies.value.find((task) => task.id === editingDailyId.value) ?? null,
);
const editingHabitId = ref<string | null>(null);
const editingHabit = computed(
  () => habits.value.find((task) => task.id === editingHabitId.value) ?? null,
);
const isCreateTodoOpen = ref(false);
const isCreateDailyOpen = ref(false);
const isCreateHabitOpen = ref(false);
const canRenderProtectedPage = computed(() => !isHydrating.value && hasActiveGame.value);

watchEffect(async () => {
  if (!import.meta.client || isHydrating.value || hasActiveGame.value) {
    return;
  }

  await navigateTo("/");
});

onMounted(() => {
  hydrateLocalState();
});

function handleTodoComplete(taskId: string) {
  completeTodoTask(taskId);
}

function handleCreateTodo(payload: { title: string; notes?: string }) {
  createTodoTask(payload);
  isCreateTodoOpen.value = false;
}

function handleCreateDaily(payload: { title: string; notes?: string }) {
  createDailyTask(payload);
  isCreateDailyOpen.value = false;
}

function handleCreateHabit(payload: { title: string; notes?: string }) {
  createHabitTask(payload);
  isCreateHabitOpen.value = false;
}

function handleEditTodo(taskId: string) {
  editingTodoId.value = taskId;
}

function handleSubmitTodoEdit(payload: { title: string; notes?: string }) {
  if (!editingTodoId.value) {
    return;
  }

  editTodoTask(editingTodoId.value, payload);
  editingTodoId.value = null;
}

function handleCancelTodoEdit() {
  editingTodoId.value = null;
}

function handleCloseTodoCreate() {
  isCreateTodoOpen.value = false;
}

function handleEditDaily(taskId: string) {
  editingDailyId.value = taskId;
}

function handleSubmitDailyEdit(payload: { title: string; notes?: string }) {
  if (!editingDailyId.value) {
    return;
  }

  editDailyTask(editingDailyId.value, payload);
  editingDailyId.value = null;
}

function handleCancelDailyEdit() {
  editingDailyId.value = null;
}

function handleCloseDailyCreate() {
  isCreateDailyOpen.value = false;
}

function handleEditHabit(taskId: string) {
  editingHabitId.value = taskId;
}

function handleSubmitHabitEdit(payload: { title: string; notes?: string }) {
  if (!editingHabitId.value) {
    return;
  }

  editHabitTask(editingHabitId.value, payload);
  editingHabitId.value = null;
}

function handleCancelHabitEdit() {
  editingHabitId.value = null;
}

function handleCloseHabitCreate() {
  isCreateHabitOpen.value = false;
}

function handleDeleteTodo(taskId: string) {
  if (!window.confirm("Deseja excluir esta todo?")) {
    return;
  }

  deleteTodoTask(taskId);

  if (editingTodoId.value === taskId) {
    editingTodoId.value = null;
  }
}

function handleDeleteDaily(taskId: string) {
  if (!window.confirm("Deseja excluir esta daily?")) {
    return;
  }

  deleteDailyTask(taskId);

  if (editingDailyId.value === taskId) {
    editingDailyId.value = null;
  }
}

function handleDeleteHabit(taskId: string) {
  if (!window.confirm("Deseja excluir este habit?")) {
    return;
  }

  deleteHabitTask(taskId);

  if (editingHabitId.value === taskId) {
    editingHabitId.value = null;
  }
}

function handleDailyComplete(taskId: string) {
  completeDailyTask(taskId);
}

function handleHabitUp(taskId: string) {
  applyHabitUpAction(taskId);
}

function handleHabitDown(taskId: string) {
  applyHabitDownAction(taskId);
}

async function handleResetState() {
  resetGameState();
  await navigateTo("/");
}
</script>

<template>
  <div
    v-if="canRenderProtectedPage"
    class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8"
  >
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="space-y-3">
        <p class="text-accent text-xs tracking-[0.35em] uppercase">Habitica Local MVP</p>
        <h1 class="text-3xl tracking-[0.2em] uppercase sm:text-4xl">Painel do Jogo</h1>
        <p class="text-muted-foreground max-w-2xl text-sm">
          Painel local-first para acompanhar progresso, concluir tarefas e registrar habitos.
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <Button as-child variant="outline" size="sm">
          <NuxtLink to="/history">Ver historico</NuxtLink>
        </Button>
        <Button size="sm" @click="handleResetState">Resetar demonstracao</Button>
      </div>
    </header>

    <PlayerSummary :player="player" />

    <section class="border-border bg-card rounded-md border p-4">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div class="space-y-2">
          <p class="text-muted-foreground text-xs tracking-[0.3em] uppercase">Criacao de Tasks</p>
          <h2 class="text-lg tracking-[0.18em] uppercase">Adicionar novas tarefas</h2>
          <p class="text-muted-foreground text-sm">
            Abra um modal para criar uma todo, daily ou habit sem sair do dashboard.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <Button variant="outline" @click="isCreateTodoOpen = true">Nova todo</Button>
          <Button variant="outline" @click="isCreateDailyOpen = true">Nova daily</Button>
          <Button variant="outline" @click="isCreateHabitOpen = true">Novo habit</Button>
        </div>
      </div>
    </section>

    <div class="grid gap-6 xl:grid-cols-3">
      <TaskList
        title="Todos"
        :tasks="todos"
        @complete="handleTodoComplete"
        @edit-todo="handleEditTodo"
        @delete-todo="handleDeleteTodo"
      />

      <TaskList
        title="Dailies"
        :tasks="dailies"
        @complete="handleDailyComplete"
        @edit-daily="handleEditDaily"
        @delete-daily="handleDeleteDaily"
      />

      <TaskList
        title="Habits"
        :tasks="habits"
        @habit-up="handleHabitUp"
        @habit-down="handleHabitDown"
        @edit-habit="handleEditHabit"
        @delete-habit="handleDeleteHabit"
      />
    </div>

    <TaskModal
      :open="isCreateTodoOpen"
      title="Nova todo"
      description="Crie uma tarefa simples do tipo todo para acompanhar no dashboard."
      @close="handleCloseTodoCreate"
    >
      <TodoForm
        title="Nova todo"
        description="Preencha os dados da todo."
        submit-label="Criar todo"
        show-cancel
        @submit="handleCreateTodo"
        @cancel="handleCloseTodoCreate"
      />
    </TaskModal>

    <TaskModal
      :open="Boolean(editingTodo)"
      title="Editar todo"
      description="Atualize apenas titulo e notas da todo selecionada."
      @close="handleCancelTodoEdit"
    >
      <TodoForm
        v-if="editingTodo"
        :initial-title="editingTodo.title"
        :initial-notes="editingTodo.notes ?? ''"
        title="Editar todo"
        description="Revise os dados antes de salvar."
        submit-label="Salvar alteracoes"
        show-cancel
        @submit="handleSubmitTodoEdit"
        @cancel="handleCancelTodoEdit"
      />
    </TaskModal>

    <TaskModal
      :open="isCreateDailyOpen"
      title="Nova daily"
      description="Crie uma tarefa recorrente simples para acompanhar no ciclo atual."
      @close="handleCloseDailyCreate"
    >
      <DailyForm
        title="Nova daily"
        description="Preencha os dados da daily."
        submit-label="Criar daily"
        show-cancel
        @submit="handleCreateDaily"
        @cancel="handleCloseDailyCreate"
      />
    </TaskModal>

    <TaskModal
      :open="Boolean(editingDaily)"
      title="Editar daily"
      description="Atualize apenas titulo e notas da daily selecionada."
      @close="handleCancelDailyEdit"
    >
      <DailyForm
        v-if="editingDaily"
        :initial-title="editingDaily.title"
        :initial-notes="editingDaily.notes ?? ''"
        title="Editar daily"
        description="Revise os dados antes de salvar."
        submit-label="Salvar alteracoes"
        show-cancel
        @submit="handleSubmitDailyEdit"
        @cancel="handleCancelDailyEdit"
      />
    </TaskModal>

    <TaskModal
      :open="isCreateHabitOpen"
      title="Novo habit"
      description="Crie um habito simples para registrar acoes positivas e negativas."
      @close="handleCloseHabitCreate"
    >
      <HabitForm
        title="Novo habit"
        description="Preencha os dados do habit."
        submit-label="Criar habit"
        show-cancel
        @submit="handleCreateHabit"
        @cancel="handleCloseHabitCreate"
      />
    </TaskModal>

    <TaskModal
      :open="Boolean(editingHabit)"
      title="Editar habit"
      description="Atualize apenas titulo e notas do habit selecionado."
      @close="handleCancelHabitEdit"
    >
      <HabitForm
        v-if="editingHabit"
        :initial-title="editingHabit.title"
        :initial-notes="editingHabit.notes ?? ''"
        title="Editar habit"
        description="Revise os dados antes de salvar."
        submit-label="Salvar alteracoes"
        show-cancel
        @submit="handleSubmitHabitEdit"
        @cancel="handleCancelHabitEdit"
      />
    </TaskModal>
  </div>
</template>
