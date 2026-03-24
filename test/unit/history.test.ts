import { beforeEach, describe, expect, it, vi } from "vitest";
import { createHistoryEntry } from "../../app/lib/history";

describe("history lib", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("createHistoryEntry cria entrada com valores explicitos", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("history-id");

    const result = createHistoryEntry({
      action: "complete_todo",
      taskId: "task-1",
      deltaXp: 10,
      deltaHp: -5,
      createdAt: "2026-03-24T10:00:00.000Z",
    });

    expect(result).toEqual({
      id: "history-id",
      action: "complete_todo",
      taskId: "task-1",
      deltaXp: 10,
      deltaHp: -5,
      createdAt: "2026-03-24T10:00:00.000Z",
    });
  });

  it("createHistoryEntry aplica defaults quando campos opcionais nao existem", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("history-id");

    const result = createHistoryEntry({
      action: "daily_reset",
    });

    expect(result.id).toBe("history-id");
    expect(result.taskId).toBeNull();
    expect(result.deltaXp).toBe(0);
    expect(result.deltaHp).toBe(0);
    expect(typeof result.createdAt).toBe("string");
  });
});
