import "server-only";
import type { CreateTaskInput, Task, TaskStatus } from "./types";
import { isValidTaskId } from "./validation";

const tasks = new Map<string, Task>([
  [
    "task_seed_1",
    {
      id: "task_seed_1",
      ownerId: "user_lead_1",
      title: "Initial planning",
      description: "Confirm sprint scope",
      dueDate: "2026-12-20",
      status: "todo",
    },
  ],
  [
    "task_seed_2",
    {
      id: "task_seed_2",
      ownerId: "user_lead_1",
      title: "Build optimistic board",
      description: "Implement status updates",
      dueDate: "2026-12-22",
      status: "in_progress",
    },
  ],
]);

export const BOARD_CACHE_TAG = "projectflow-board";

export async function listTasksByOwner(ownerId: string): Promise<Task[]> {
  return Array.from(tasks.values()).filter((t) => t.ownerId === ownerId);
}

export async function getTaskByIdForOwner(
  taskId: string,
  ownerId: string,
): Promise<Task | null> {
  if (!isValidTaskId(taskId)) return null;
  const task = tasks.get(taskId);
  if (!task || task.ownerId !== ownerId) return null;
  return task;
}

export async function insertTask(
  ownerId: string,
  input: CreateTaskInput,
): Promise<Task> {
  const id = `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const task: Task = {
    id,
    ownerId,
    ...input,
  };
  tasks.set(id, task);
  return task;
}

export async function updateTaskStatusForOwner(
  taskId: string,
  ownerId: string,
  status: TaskStatus,
): Promise<Task | null> {
  const existing = await getTaskByIdForOwner(taskId, ownerId);
  if (!existing) return null;
  const updated: Task = { ...existing, status };
  tasks.set(taskId, updated);
  return updated;
}
