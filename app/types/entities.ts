export type TaskType = "todo" | "daily" | "habit";
export type AvatarType = "male" | "female";

export type HistoryAction =
  | "complete_todo"
  | "complete_daily"
  | "habit_positive"
  | "habit_negative"
  | "daily_reset";

export interface Task {
  id: string;
  type: TaskType;
  title: string;
  notes: string | null;
  completed: boolean;
  streak: number;
  positiveCount: number;
  negativeCount: number;
  lastCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Player {
  id: string;
  name: string;
  avatarType: AvatarType | null;
  xp: number;
  hp: number;
  level: number;
  lastDailyResetAt: string | null;
}

export interface HistoryEntry {
  id: string;
  action: HistoryAction;
  taskId: string | null;
  deltaXp: number;
  deltaHp: number;
  createdAt: string;
}

export interface GameState {
  player: Player;
  tasks: Task[];
  history: HistoryEntry[];
}
