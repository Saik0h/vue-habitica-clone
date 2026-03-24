import { describe, expect, it } from "vitest";
import { gainXp, loseHp, recalculateLevel } from "../../app/lib/player";
import type { Player } from "../../app/types/entities";

function createPlayer(overrides: Partial<Player> = {}): Player {
  return {
    id: "player-1",
    name: "Jogador",
    avatarType: "male",
    xp: 0,
    hp: 50,
    level: 1,
    lastDailyResetAt: "2026-03-23T00:00:00.000Z",
    ...overrides,
  };
}

describe("player lib", () => {
  it("gainXp soma xp com valor positivo", () => {
    const result = gainXp(createPlayer({ xp: 10 }), 15);

    expect(result.xp).toBe(25);
  });

  it("gainXp ignora valor negativo", () => {
    const result = gainXp(createPlayer({ xp: 10 }), -5);

    expect(result.xp).toBe(10);
  });

  it("loseHp reduz hp", () => {
    const result = loseHp(createPlayer({ hp: 30 }), 10);

    expect(result.hp).toBe(20);
  });

  it("loseHp nao deixa hp negativo", () => {
    const result = loseHp(createPlayer({ hp: 5 }), 20);

    expect(result.hp).toBe(0);
  });

  it("loseHp ignora valor negativo", () => {
    const result = loseHp(createPlayer({ hp: 20 }), -5);

    expect(result.hp).toBe(20);
  });

  it("recalculateLevel calcula nivel com base no xp", () => {
    const result = recalculateLevel(createPlayer({ xp: 250, level: 1 }));

    expect(result.level).toBe(3);
    expect(result.hp).toBe(90);
  });

  it("recalculateLevel mantem nivel minimo 1", () => {
    const result = recalculateLevel(createPlayer({ xp: 0, level: 10 }));

    expect(result.level).toBe(1);
    expect(result.hp).toBe(50);
  });

  it("recalculateLevel recupera hp ao subir um nivel", () => {
    const result = recalculateLevel(createPlayer({ xp: 100, hp: 30, level: 1 }));

    expect(result.level).toBe(2);
    expect(result.hp).toBe(50);
  });
});
