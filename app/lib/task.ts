import type { Task } from "@/types/entities";

interface TodoTaskInput {
  title: string;
  notes?: string;
}

interface DailyTaskInput {
  title: string;
  notes?: string;
}

interface HabitTaskInput {
  title: string;
  notes?: string;
}

function toIsoString(value?: string): string {
  return value ?? new Date().toISOString();
}

function updateTaskTimestamp(task: Task, updatedAt: string): Task {
  return {
    ...task,
    updatedAt,
  };
}

export function completeTodo(task: Task, completedAt?: string): Task {
  if (task.type !== "todo" || task.completed) {
    return task;
  }

  const timestamp = toIsoString(completedAt);

  return {
    ...updateTaskTimestamp(task, timestamp),
    completed: true,
    lastCompletedAt: timestamp,
  };
}

export function createTodo(input: TodoTaskInput, createdAt?: string): Task {
  const timestamp = toIsoString(createdAt);
  const notes = input.notes?.trim() ?? "";

  return {
    id: crypto.randomUUID(),
    type: "todo",
    title: input.title.trim(),
    notes: notes.length > 0 ? notes : null,
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function editTodo(task: Task, input: TodoTaskInput, updatedAt?: string): Task {
  if (task.type !== "todo") {
    return task;
  }

  const timestamp = toIsoString(updatedAt);
  const notes = input.notes?.trim() ?? "";

  return {
    ...task,
    title: input.title.trim(),
    notes: notes.length > 0 ? notes : null,
    updatedAt: timestamp,
  };
}

export function removeTodo(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task) => !(task.type === "todo" && task.id === taskId));
}

export function createDaily(input: DailyTaskInput, createdAt?: string): Task {
  const timestamp = toIsoString(createdAt);
  const notes = input.notes?.trim() ?? "";

  return {
    id: crypto.randomUUID(),
    type: "daily",
    title: input.title.trim(),
    notes: notes.length > 0 ? notes : null,
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function editDaily(task: Task, input: DailyTaskInput, updatedAt?: string): Task {
  if (task.type !== "daily") {
    return task;
  }

  const timestamp = toIsoString(updatedAt);
  const notes = input.notes?.trim() ?? "";

  return {
    ...task,
    title: input.title.trim(),
    notes: notes.length > 0 ? notes : null,
    updatedAt: timestamp,
  };
}

export function removeDaily(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task) => !(task.type === "daily" && task.id === taskId));
}

export function createHabit(input: HabitTaskInput, createdAt?: string): Task {
  const timestamp = toIsoString(createdAt);
  const notes = input.notes?.trim() ?? "";

  return {
    id: crypto.randomUUID(),
    type: "habit",
    title: input.title.trim(),
    notes: notes.length > 0 ? notes : null,
    completed: false,
    streak: 0,
    positiveCount: 0,
    negativeCount: 0,
    lastCompletedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function editHabit(task: Task, input: HabitTaskInput, updatedAt?: string): Task {
  if (task.type !== "habit") {
    return task;
  }

  const timestamp = toIsoString(updatedAt);
  const notes = input.notes?.trim() ?? "";

  return {
    ...task,
    title: input.title.trim(),
    notes: notes.length > 0 ? notes : null,
    updatedAt: timestamp,
  };
}

export function removeHabit(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task) => !(task.type === "habit" && task.id === taskId));
}

export function completeDaily(task: Task, completedAt?: string): Task {
  if (task.type !== "daily" || task.completed) {
    return task;
  }

  const timestamp = toIsoString(completedAt);

  return {
    ...updateTaskTimestamp(task, timestamp),
    completed: true,
    streak: task.streak + 1,
    lastCompletedAt: timestamp,
  };
}

export function applyHabitUp(task: Task, occurredAt?: string): Task {
  if (task.type !== "habit") {
    return task;
  }

  const timestamp = toIsoString(occurredAt);

  return {
    ...updateTaskTimestamp(task, timestamp),
    positiveCount: task.positiveCount + 1,
    lastCompletedAt: timestamp,
  };
}

export function applyHabitDown(task: Task, occurredAt?: string): Task {
  if (task.type !== "habit") {
    return task;
  }

  const timestamp = toIsoString(occurredAt);

  return {
    ...updateTaskTimestamp(task, timestamp),
    negativeCount: task.negativeCount + 1,
    lastCompletedAt: timestamp,
  };
}

export function resetDailies(tasks: Task[], resetAt?: string): Task[] {
  const timestamp = toIsoString(resetAt);

  return tasks.map((task) => {
    if (task.type !== "daily") {
      return task;
    }

    return {
      ...task,
      completed: false,
      updatedAt: timestamp,
    };
  });
}

export function shouldResetDailies(lastDailyResetAt: string | null, now: string | Date): boolean {
  if (!lastDailyResetAt) {
    return true;
  }

  const currentDate = new Date(now);
  const lastResetDate = new Date(lastDailyResetAt);

  return (
    currentDate.getFullYear() !== lastResetDate.getFullYear() ||
    currentDate.getMonth() !== lastResetDate.getMonth() ||
    currentDate.getDate() !== lastResetDate.getDate()
  );
}
