import { createHistoryEntry } from "@/lib/history";
import type { HistoryAction } from "@/types/entities";

interface RecordHistoryInput {
  action: HistoryAction;
  taskId?: string | null;
  deltaXp?: number;
  deltaHp?: number;
  createdAt?: string;
}

export function useHistory() {
  const gameStore = useGameStore();

  function recordHistory(input: RecordHistoryInput) {
    const entry = createHistoryEntry(input);
    gameStore.addHistoryEntry(entry);

    return entry;
  }

  return {
    history: computed(() => gameStore.history),
    recordHistory,
  };
}
