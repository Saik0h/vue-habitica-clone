export function useGameState() {
  const gameStore = useGameStore();
  const { runDailyReset } = useDailyReset();
  const hasPersistedGame = useState("has-persisted-game", () => false);

  function hydrateLocalState() {
    runDailyReset(new Date().toISOString(), { silent: true });
  }

  function resetGameState() {
    gameStore.resetState();
  }

  function startNewGame(profile: { name: string; avatarType: "male" | "female" }) {
    const timestamp = new Date().toISOString();

    gameStore.resetState();
    gameStore.setPlayer({
      ...gameStore.player,
      id: crypto.randomUUID(),
      name: profile.name.trim(),
      avatarType: profile.avatarType,
      lastDailyResetAt: timestamp,
    });

    hasPersistedGame.value = true;
  }

  const hasActiveGame = computed(
    () => gameStore.player.name.trim().length > 0 && gameStore.player.avatarType !== null,
  );

  return {
    isHydrating: computed(() => gameStore.isHydrating),
    player: computed(() => gameStore.player),
    tasks: computed(() => gameStore.tasks),
    history: computed(() => gameStore.history),
    todos: computed(() => gameStore.todos),
    dailies: computed(() => gameStore.dailies),
    habits: computed(() => gameStore.habits),
    hasPersistedGame: computed(() => hasPersistedGame.value),
    hasActiveGame,
    hydrateLocalState,
    resetGameState,
    startNewGame,
  };
}
