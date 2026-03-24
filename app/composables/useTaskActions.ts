import { TASK_REWARDS } from "@/constants/game";
import { gainXp, loseHp, recalculateLevel } from "@/lib/player";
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
} from "@/lib/task";
import { dailySchema } from "@/schemas/daily";
import { habitSchema } from "@/schemas/habit";
import { todoSchema } from "@/schemas/todo";
import type { HistoryAction, Task } from "@/types/entities";

interface TaskActionResult {
  task: Task;
  action: HistoryAction;
  deltaXp: number;
  deltaHp: number;
}

export function useTaskActions() {
  const gameStore = useGameStore();
  const { recordHistory } = useHistory();
  const { runDailyReset } = useDailyReset();

  function updatePlayer(deltaXp: number, deltaHp: number) {
    let nextPlayer = gameStore.player;

    if (deltaXp > 0) {
      nextPlayer = gainXp(nextPlayer, deltaXp);
    }

    if (deltaHp < 0) {
      nextPlayer = loseHp(nextPlayer, Math.abs(deltaHp));
    }

    gameStore.setPlayer(recalculateLevel(nextPlayer));
  }

  function replaceTask(nextTask: Task) {
    const nextTasks = gameStore.tasks.map((task) => (task.id === nextTask.id ? nextTask : task));
    gameStore.setTasks(nextTasks);
  }

  // Centraliza o commit de uma acao do jogo: task, player e historico
  // sao atualizados juntos a partir do resultado produzido pela regra.
  function commitTaskAction(result: TaskActionResult, occurredAt: string) {
    replaceTask(result.task);
    updatePlayer(result.deltaXp, result.deltaHp);

    recordHistory({
      action: result.action,
      taskId: result.task.id,
      deltaXp: result.deltaXp,
      deltaHp: result.deltaHp,
      createdAt: occurredAt,
    });

    return result.task;
  }

  function findTask(taskId: string) {
    return gameStore.tasks.find((task) => task.id === taskId) ?? null;
  }

  function createTodoTask(
    input: { title: string; notes?: string },
    now = new Date().toISOString(),
  ) {
    const parsedInput = todoSchema.safeParse(input);

    if (!parsedInput.success) {
      return null;
    }

    const nextTask = createTodo(parsedInput.data, now);
    gameStore.setTasks([nextTask, ...gameStore.tasks]);

    return nextTask;
  }

  function editTodoTask(
    taskId: string,
    input: { title: string; notes?: string },
    now = new Date().toISOString(),
  ) {
    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const parsedInput = todoSchema.safeParse(input);

    if (!parsedInput.success) {
      return null;
    }

    const nextTask = editTodo(task, parsedInput.data, now);

    if (nextTask === task) {
      return task;
    }

    replaceTask(nextTask);

    return nextTask;
  }

  function deleteTodoTask(taskId: string) {
    const task = findTask(taskId);

    if (!task || task.type !== "todo") {
      return null;
    }

    const nextTasks = removeTodo(gameStore.tasks, taskId);
    gameStore.setTasks(nextTasks);

    return task;
  }

  function createDailyTask(
    input: { title: string; notes?: string },
    now = new Date().toISOString(),
  ) {
    const parsedInput = dailySchema.safeParse(input);

    if (!parsedInput.success) {
      return null;
    }

    const nextTask = createDaily(parsedInput.data, now);
    gameStore.setTasks([nextTask, ...gameStore.tasks]);

    return nextTask;
  }

  function editDailyTask(
    taskId: string,
    input: { title: string; notes?: string },
    now = new Date().toISOString(),
  ) {
    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const parsedInput = dailySchema.safeParse(input);

    if (!parsedInput.success) {
      return null;
    }

    const nextTask = editDaily(task, parsedInput.data, now);

    if (nextTask === task) {
      return task;
    }

    replaceTask(nextTask);

    return nextTask;
  }

  function deleteDailyTask(taskId: string) {
    const task = findTask(taskId);

    if (!task || task.type !== "daily") {
      return null;
    }

    const nextTasks = removeDaily(gameStore.tasks, taskId);
    gameStore.setTasks(nextTasks);

    return task;
  }

  function createHabitTask(
    input: { title: string; notes?: string },
    now = new Date().toISOString(),
  ) {
    const parsedInput = habitSchema.safeParse(input);

    if (!parsedInput.success) {
      return null;
    }

    const nextTask = createHabit(parsedInput.data, now);
    gameStore.setTasks([nextTask, ...gameStore.tasks]);

    return nextTask;
  }

  function editHabitTask(
    taskId: string,
    input: { title: string; notes?: string },
    now = new Date().toISOString(),
  ) {
    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const parsedInput = habitSchema.safeParse(input);

    if (!parsedInput.success) {
      return null;
    }

    const nextTask = editHabit(task, parsedInput.data, now);

    if (nextTask === task) {
      return task;
    }

    replaceTask(nextTask);

    return nextTask;
  }

  function deleteHabitTask(taskId: string) {
    const task = findTask(taskId);

    if (!task || task.type !== "habit") {
      return null;
    }

    const nextTasks = removeHabit(gameStore.tasks, taskId);
    gameStore.setTasks(nextTasks);

    return task;
  }

  function completeTodoTask(taskId: string, now = new Date().toISOString()) {
    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const nextTask = completeTodo(task, now);

    if (nextTask === task) {
      return task;
    }

    return commitTaskAction(
      {
        task: nextTask,
        action: "complete_todo",
        deltaXp: TASK_REWARDS.todoXp,
        deltaHp: 0,
      },
      now,
    );
  }

  function completeDailyTask(taskId: string, now = new Date().toISOString()) {
    runDailyReset(now);

    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const nextTask = completeDaily(task, now);

    if (nextTask === task) {
      return task;
    }

    return commitTaskAction(
      {
        task: nextTask,
        action: "complete_daily",
        deltaXp: TASK_REWARDS.dailyXp,
        deltaHp: 0,
      },
      now,
    );
  }

  function applyHabitUpAction(taskId: string, now = new Date().toISOString()) {
    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const nextTask = applyHabitUp(task, now);

    if (nextTask === task) {
      return task;
    }

    return commitTaskAction(
      {
        task: nextTask,
        action: "habit_positive",
        deltaXp: TASK_REWARDS.habitUpXp,
        deltaHp: 0,
      },
      now,
    );
  }

  function applyHabitDownAction(taskId: string, now = new Date().toISOString()) {
    const task = findTask(taskId);

    if (!task) {
      return null;
    }

    const nextTask = applyHabitDown(task, now);

    if (nextTask === task) {
      return task;
    }

    return commitTaskAction(
      {
        task: nextTask,
        action: "habit_negative",
        deltaXp: 0,
        deltaHp: TASK_REWARDS.habitDownHp,
      },
      now,
    );
  }

  return {
    createTodoTask,
    editTodoTask,
    deleteTodoTask,
    createDailyTask,
    editDailyTask,
    deleteDailyTask,
    createHabitTask,
    editHabitTask,
    deleteHabitTask,
    completeTodoTask,
    completeDailyTask,
    applyHabitUpAction,
    applyHabitDownAction,
  };
}
