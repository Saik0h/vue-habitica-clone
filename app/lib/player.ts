import { XP_PER_LEVEL } from "@/constants/game";
import type { Player } from "@/types/entities";

export function gainXp(player: Player, amount: number): Player {
  const safeAmount = Math.max(0, amount);

  return {
    ...player,
    xp: player.xp + safeAmount,
  };
}

export function loseHp(player: Player, amount: number): Player {
  const safeAmount = Math.max(0, amount);

  return {
    ...player,
    hp: Math.max(0, player.hp - safeAmount),
  };
}

export function recalculateLevel(player: Player): Player {
  const nextLevel = Math.max(1, Math.floor(player.xp / XP_PER_LEVEL) + 1);

  return {
    ...player,
    level: nextLevel,
  };
}
