import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyHabitDown,
  applyHabitUp,
  completeDaily,
  completeTodo,
  createDaily,
  createHabit,
  createTodo,
  editDaily,
  editHabit,
  editTodo,
  removeDaily,
  removeHabit,
  removeTodo,
  resetDailies,
  shouldResetDailies,
} from "../../app/lib/task";
import type { Task } from "../../app/types/entities";

function createTask(overrides: Partial<Task> = {}): Task {
  return {
    id: "task-1",
    type: "todo",
    title: "Task base",
    notes: null,
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: "2026-03-23T00:00:00.000Z",
    updatedAt: "2026-03-23T00:00:00.000Z",
    ...overrides,
  };
}

describe("task lib", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe("completeTodo", () => {
    it("completa uma todo valida", () => {
      const task = createTask({ type: "todo" });

      const result = completeTodo(task, "2026-03-24T10:00:00.000Z");

      expect(result.completed).toBe(true);
      expect(result.lastCompletedAt).toBe("2026-03-24T10:00:00.000Z");
      expect(result.updatedAt).toBe("2026-03-24T10:00:00.000Z");
    });

    it("nao altera task de tipo invalido", () => {
      const task = createTask({ type: "daily" });

      expect(completeTodo(task, "2026-03-24T10:00:00.000Z")).toBe(task);
    });

    it("nao altera todo ja concluida", () => {
      const task = createTask({ type: "todo", completed: true });

      expect(completeTodo(task, "2026-03-24T10:00:00.000Z")).toBe(task);
    });
  });

  describe("completeDaily", () => {
    it("completa daily e incrementa streak", () => {
      const task = createTask({ type: "daily", streak: 2 });

      const result = completeDaily(task, "2026-03-24T10:00:00.000Z");

      expect(result.completed).toBe(true);
      expect(result.streak).toBe(3);
      expect(result.lastCompletedAt).toBe("2026-03-24T10:00:00.000Z");
    });

    it("nao altera tipo invalido", () => {
      const task = createTask({ type: "todo" });

      expect(completeDaily(task, "2026-03-24T10:00:00.000Z")).toBe(task);
    });

    it("nao altera daily ja concluida", () => {
      const task = createTask({ type: "daily", completed: true });

      expect(completeDaily(task, "2026-03-24T10:00:00.000Z")).toBe(task);
    });
  });

  describe("applyHabitUp", () => {
    it("incrementa contador positivo em habit", () => {
      const task = createTask({ type: "habit", positiveCount: 1 });

      const result = applyHabitUp(task, "2026-03-24T10:00:00.000Z");

      expect(result.positiveCount).toBe(2);
      expect(result.lastCompletedAt).toBe("2026-03-24T10:00:00.000Z");
    });

    it("nao altera task de outro tipo", () => {
      const task = createTask({ type: "todo" });

      expect(applyHabitUp(task, "2026-03-24T10:00:00.000Z")).toBe(task);
    });
  });

  describe("applyHabitDown", () => {
    it("incrementa contador negativo em habit", () => {
      const task = createTask({ type: "habit", negativeCount: 1 });

      const result = applyHabitDown(task, "2026-03-24T10:00:00.000Z");

      expect(result.negativeCount).toBe(2);
      expect(result.lastCompletedAt).toBe("2026-03-24T10:00:00.000Z");
    });

    it("nao altera task de outro tipo", () => {
      const task = createTask({ type: "daily" });

      expect(applyHabitDown(task, "2026-03-24T10:00:00.000Z")).toBe(task);
    });
  });

  describe("resetDailies", () => {
    it("reseta apenas dailies", () => {
      const tasks = [
        createTask({ id: "todo-1", type: "todo", completed: true }),
        createTask({ id: "daily-1", type: "daily", completed: true }),
      ];

      const result = resetDailies(tasks, "2026-03-25T00:00:00.000Z");

      expect(result[0].completed).toBe(true);
      expect(result[1].completed).toBe(false);
      expect(result[1].updatedAt).toBe("2026-03-25T00:00:00.000Z");
    });
  });

  describe("shouldResetDailies", () => {
    it("retorna true quando nao ha ultimo reset", () => {
      expect(shouldResetDailies(null, "2026-03-24T10:00:00.000Z")).toBe(true);
    });

    it("retorna false no mesmo dia", () => {
      expect(shouldResetDailies("2026-03-24T12:00:00.000Z", "2026-03-24T18:00:00.000Z")).toBe(
        false,
      );
    });

    it("retorna true em outro dia", () => {
      expect(shouldResetDailies("2026-03-24T12:00:00.000Z", "2026-03-25T12:00:00.000Z")).toBe(true);
    });
  });

  describe("todo crud", () => {
    it("createTodo cria task com shape esperado", () => {
      vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("todo-id");

      const result = createTodo(
        { title: "  Nova todo  ", notes: "  Nota  " },
        "2026-03-24T10:00:00.000Z",
      );

      expect(result).toEqual(
        expect.objectContaining({
          id: "todo-id",
          type: "todo",
          title: "Nova todo",
          notes: "Nota",
          completed: false,
          createdAt: "2026-03-24T10:00:00.000Z",
          updatedAt: "2026-03-24T10:00:00.000Z",
        }),
      );
    });

    it("createTodo normaliza notas vazias para null", () => {
      vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("todo-id");

      const result = createTodo({ title: "Nova todo", notes: "   " }, "2026-03-24T10:00:00.000Z");

      expect(result.notes).toBeNull();
    });

    it("editTodo altera apenas todo", () => {
      const task = createTask({ type: "todo", title: "Antigo", notes: "Velha" });

      const result = editTodo(
        task,
        { title: "  Novo  ", notes: "  Nota nova " },
        "2026-03-24T10:00:00.000Z",
      );

      expect(result.title).toBe("Novo");
      expect(result.notes).toBe("Nota nova");
      expect(result.updatedAt).toBe("2026-03-24T10:00:00.000Z");
    });

    it("editTodo nao altera task de outro tipo", () => {
      const task = createTask({ type: "daily" });

      expect(editTodo(task, { title: "Novo" }, "2026-03-24T10:00:00.000Z")).toBe(task);
    });

    it("removeTodo remove apenas todo com id correspondente", () => {
      const tasks = [
        createTask({ id: "todo-1", type: "todo" }),
        createTask({ id: "daily-1", type: "daily" }),
        createTask({ id: "todo-2", type: "todo" }),
      ];

      const result = removeTodo(tasks, "todo-1");

      expect(result.map((task) => task.id)).toEqual(["daily-1", "todo-2"]);
    });
  });

  describe("daily crud", () => {
    it("createDaily cria daily com shape esperado", () => {
      vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("daily-id");

      const result = createDaily(
        { title: "  Nova daily  ", notes: "  Nota  " },
        "2026-03-24T10:00:00.000Z",
      );

      expect(result).toEqual(
        expect.objectContaining({
          id: "daily-id",
          type: "daily",
          title: "Nova daily",
          notes: "Nota",
          streak: 0,
          completed: false,
        }),
      );
    });

    it("editDaily altera apenas daily", () => {
      const task = createTask({ type: "daily", title: "Antiga", notes: "Velha" });

      const result = editDaily(
        task,
        { title: "  Nova  ", notes: "  Nota nova " },
        "2026-03-24T10:00:00.000Z",
      );

      expect(result.title).toBe("Nova");
      expect(result.notes).toBe("Nota nova");
    });

    it("editDaily nao altera task de outro tipo", () => {
      const task = createTask({ type: "habit" });

      expect(editDaily(task, { title: "Nova" }, "2026-03-24T10:00:00.000Z")).toBe(task);
    });

    it("removeDaily remove apenas daily correspondente", () => {
      const tasks = [
        createTask({ id: "daily-1", type: "daily" }),
        createTask({ id: "habit-1", type: "habit" }),
      ];

      const result = removeDaily(tasks, "daily-1");

      expect(result.map((task) => task.id)).toEqual(["habit-1"]);
    });
  });

  describe("habit crud", () => {
    it("createHabit cria habit com contadores zerados", () => {
      vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("habit-id");

      const result = createHabit(
        { title: "  Novo habit  ", notes: "  Nota  " },
        "2026-03-24T10:00:00.000Z",
      );

      expect(result).toEqual(
        expect.objectContaining({
          id: "habit-id",
          type: "habit",
          title: "Novo habit",
          notes: "Nota",
          positiveCount: 0,
          negativeCount: 0,
          completed: false,
        }),
      );
    });

    it("editHabit altera apenas habit", () => {
      const task = createTask({ type: "habit", title: "Antigo", notes: "Velha" });

      const result = editHabit(
        task,
        { title: "  Novo  ", notes: "  Nota nova " },
        "2026-03-24T10:00:00.000Z",
      );

      expect(result.title).toBe("Novo");
      expect(result.notes).toBe("Nota nova");
    });

    it("editHabit nao altera task de outro tipo", () => {
      const task = createTask({ type: "todo" });

      expect(editHabit(task, { title: "Novo" }, "2026-03-24T10:00:00.000Z")).toBe(task);
    });

    it("removeHabit remove apenas habit correspondente", () => {
      const tasks = [
        createTask({ id: "habit-1", type: "habit" }),
        createTask({ id: "todo-1", type: "todo" }),
      ];

      const result = removeHabit(tasks, "habit-1");

      expect(result.map((task) => task.id)).toEqual(["todo-1"]);
    });
  });
});
