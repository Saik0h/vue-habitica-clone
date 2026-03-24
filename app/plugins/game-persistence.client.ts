import type { AvatarType, GameState, HistoryEntry, Player, Task } from "@/types/entities";

const GAME_STORAGE_KEY = "habitica-local-game-state";
const GAME_STORAGE_VERSION = 2;
const VALID_TASK_TYPES = ["todo", "daily", "habit"] as const;
const VALID_AVATAR_TYPES = ["male", "female"] as const;
const VALID_HISTORY_ACTIONS = [
  "complete_todo",
  "complete_daily",
  "habit_positive",
  "habit_negative",
  "daily_reset",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPlayer(value: unknown): value is Player {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    (value.avatarType === null ||
      VALID_AVATAR_TYPES.includes(value.avatarType as (typeof VALID_AVATAR_TYPES)[number])) &&
    typeof value.xp === "number" &&
    typeof value.hp === "number" &&
    typeof value.level === "number" &&
    (typeof value.lastDailyResetAt === "string" || value.lastDailyResetAt === null)
  );
}

function migratePlayer(value: Record<string, unknown>): Player | null {
  if (
    typeof value.id !== "string" ||
    typeof value.xp !== "number" ||
    typeof value.hp !== "number" ||
    typeof value.level !== "number" ||
    (typeof value.lastDailyResetAt !== "string" && value.lastDailyResetAt !== null)
  ) {
    return null;
  }

  const name = typeof value.name === "string" ? value.name : "";
  const avatarType = VALID_AVATAR_TYPES.includes(value.avatarType as AvatarType)
    ? (value.avatarType as AvatarType)
    : null;

  return {
    id: value.id,
    name,
    avatarType,
    xp: value.xp,
    hp: value.hp,
    level: value.level,
    lastDailyResetAt: value.lastDailyResetAt,
  };
}

function isTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    VALID_TASK_TYPES.includes(value.type as (typeof VALID_TASK_TYPES)[number]) &&
    typeof value.title === "string" &&
    (typeof value.notes === "string" || value.notes === null) &&
    typeof value.completed === "boolean" &&
    typeof value.streak === "number" &&
    typeof value.positiveCount === "number" &&
    typeof value.negativeCount === "number" &&
    (typeof value.lastCompletedAt === "string" || value.lastCompletedAt === null) &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  );
}

function isHistoryEntry(value: unknown): value is HistoryEntry {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    VALID_HISTORY_ACTIONS.includes(value.action as (typeof VALID_HISTORY_ACTIONS)[number]) &&
    (typeof value.taskId === "string" || value.taskId === null) &&
    typeof value.deltaXp === "number" &&
    typeof value.deltaHp === "number" &&
    typeof value.createdAt === "string"
  );
}

function parsePersistedState(rawState: string | null): GameState | null {
  if (!rawState) {
    return null;
  }

  try {
    const parsedPayload = JSON.parse(rawState) as unknown;

    if (!isRecord(parsedPayload) || !isRecord(parsedPayload.state)) {
      return null;
    }

    if (!Array.isArray(parsedPayload.state.tasks) || !Array.isArray(parsedPayload.state.history)) {
      return null;
    }

    const player =
      parsedPayload.version === GAME_STORAGE_VERSION
        ? isPlayer(parsedPayload.state.player)
          ? parsedPayload.state.player
          : null
        : parsedPayload.version === 1 && isRecord(parsedPayload.state.player)
          ? migratePlayer(parsedPayload.state.player)
          : null;

    if (!player) {
      return null;
    }

    if (
      !parsedPayload.state.tasks.every(isTask) ||
      !parsedPayload.state.history.every(isHistoryEntry)
    ) {
      return null;
    }

    return {
      player,
      tasks: parsedPayload.state.tasks,
      history: parsedPayload.state.history,
    };
  } catch {
    return null;
  }
}

function hasActiveProfile(state: GameState): boolean {
  return state.player.name.trim().length > 0 && state.player.avatarType !== null;
}

export default defineNuxtPlugin(() => {
  const gameStore = useGameStore();
  const hasPersistedGame = useState("has-persisted-game", () => false);
  let isHydrating = false;

  gameStore.setHydrating(true);
  isHydrating = true;

  try {
    const persistedState = parsePersistedState(localStorage.getItem(GAME_STORAGE_KEY));

    if (persistedState) {
      gameStore.setPlayer(persistedState.player);
      gameStore.setTasks(persistedState.tasks);
      gameStore.setHistory(persistedState.history);
      hasPersistedGame.value = hasActiveProfile(persistedState);

      if (!hasActiveProfile(persistedState)) {
        localStorage.removeItem(GAME_STORAGE_KEY);
      }
    } else {
      hasPersistedGame.value = false;
    }
  } finally {
    isHydrating = false;
    gameStore.setHydrating(false);
  }

  watch(
    () => ({
      player: gameStore.player,
      tasks: gameStore.tasks,
      history: gameStore.history,
    }),
    (state) => {
      if (isHydrating) {
        return;
      }

      if (!hasActiveProfile(state)) {
        hasPersistedGame.value = false;
        localStorage.removeItem(GAME_STORAGE_KEY);
        return;
      }

      hasPersistedGame.value = true;
      localStorage.setItem(
        GAME_STORAGE_KEY,
        JSON.stringify({
          version: GAME_STORAGE_VERSION,
          state,
        }),
      );
    },
    { deep: true },
  );
});
