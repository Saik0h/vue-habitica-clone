import { resetDailies, shouldResetDailies } from "@/lib/task";

interface RunDailyResetOptions {
  silent?: boolean;
}

export function useDailyReset() {
  const gameStore = useGameStore();
  const { recordHistory } = useHistory();

  function runDailyReset(now = new Date().toISOString(), options: RunDailyResetOptions = {}) {
    if (!shouldResetDailies(gameStore.player.lastDailyResetAt, now)) {
      return false;
    }

    const nextTasks = resetDailies(gameStore.tasks, now);
    gameStore.setTasks(nextTasks);
    gameStore.setPlayer({
      ...gameStore.player,
      lastDailyResetAt: now,
    });

    if (!options.silent) {
      recordHistory({
        action: "daily_reset",
        createdAt: now,
      });
    }

    return true;
  }

  return {
    runDailyReset,
  };
}
