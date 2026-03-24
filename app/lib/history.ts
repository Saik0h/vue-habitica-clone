import type { HistoryAction, HistoryEntry } from "@/types/entities";

interface CreateHistoryEntryInput {
  action: HistoryAction;
  taskId?: string | null;
  deltaXp?: number;
  deltaHp?: number;
  createdAt?: string;
}

export function createHistoryEntry(input: CreateHistoryEntryInput): HistoryEntry {
  return {
    id: crypto.randomUUID(),
    action: input.action,
    taskId: input.taskId ?? null,
    deltaXp: input.deltaXp ?? 0,
    deltaHp: input.deltaHp ?? 0,
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}
