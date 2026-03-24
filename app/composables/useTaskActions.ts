import { TASK_REWARDS } from "@/constants/game";
import { gainXp, loseHp, recalculateLevel } from "@/lib/player";
import { applyHabitDown, applyHabitUp, completeDaily, completeTodo } from "@/lib/task";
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
    completeTodoTask,
    completeDailyTask,
    applyHabitUpAction,
    applyHabitDownAction,
  };
}
