import type { GameState, HistoryEntry, Player, Task } from "@/types/entities";

const initialPlayer: Player = {
  id: "player-1",
  name: "",
  avatarType: null,
  xp: 0,
  hp: 50,
  level: 1,
  lastDailyResetAt: "2026-03-23T00:00:00.000Z",
};

const initialTasks: Task[] = [
  {
    id: "task-todo-1",
    type: "todo",
    title: "Definir MVP do jogo",
    notes: "Concluir uma vez.",
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: "2026-03-23T00:00:00.000Z",
    updatedAt: "2026-03-23T00:00:00.000Z",
  },
  {
    id: "task-daily-1",
    type: "daily",
    title: "Revisar tarefas do dia",
    notes: "Pode ser concluida uma vez por ciclo.",
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: "2026-03-23T00:00:00.000Z",
    updatedAt: "2026-03-23T00:00:00.000Z",
  },
  {
    id: "task-habit-1",
    type: "habit",
    title: "Beber agua",
    notes: "Aceita acoes positivas e negativas.",
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: "2026-03-23T00:00:00.000Z",
    updatedAt: "2026-03-23T00:00:00.000Z",
  },
];

const initialHistory: HistoryEntry[] = [];

function createInitialState(): GameState {
  return {
    player: { ...initialPlayer },
    tasks: initialTasks.map((task) => ({ ...task })),
    history: initialHistory.map((entry) => ({ ...entry })),
  };
}

export const useGameStore = defineStore("game", {
  state: (): GameState & { isHydrating: boolean } => ({
    ...createInitialState(),
    isHydrating: true,
  }),

  getters: {
    todos: (state) => state.tasks.filter((task) => task.type === "todo"),
    dailies: (state) => state.tasks.filter((task) => task.type === "daily"),
    habits: (state) => state.tasks.filter((task) => task.type === "habit"),
    completedTasks: (state) => state.tasks.filter((task) => task.completed),
  },

  actions: {
    setHydrating(isHydrating: boolean) {
      this.isHydrating = isHydrating;
    },

    setPlayer(player: Player) {
      this.player = player;
    },

    setTasks(tasks: Task[]) {
      this.tasks = tasks;
    },

    updateTask(taskId: string, nextTask: Task) {
      const index = this.tasks.findIndex((task) => task.id === taskId);

      if (index === -1) {
        return;
      }

      this.tasks[index] = nextTask;
    },

    addHistoryEntry(entry: HistoryEntry) {
      this.history.unshift(entry);
    },

    setHistory(history: HistoryEntry[]) {
      this.history = history;
    },

    resetState() {
      const initialState = createInitialState();
      this.player = initialState.player;
      this.tasks = initialState.tasks;
      this.history = initialState.history;
    },
  },
});
