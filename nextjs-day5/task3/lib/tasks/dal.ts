import "server-only";
import type { Task, TaskInput } from "./types";

const tasks = new Map<string, Task>();

export function isValidTaskId(id: string): boolean {
  return /^task_[a-zA-Z0-9_]+$/.test(id);
}

export async function listTasksByOwner(ownerId: string): Promise<Task[]> {
  return Array.from(tasks.values()).filter((task) => task.ownerId === ownerId);
}

export async function getTaskByIdForOwner(
  taskId: string,
  ownerId: string,
): Promise<Task | null> {
  if (!isValidTaskId(taskId)) {
    return null;
  }
  const task = tasks.get(taskId);
  if (!task || task.ownerId !== ownerId) {
    return null;
  }
  return task;
}

export async function insertTask(
  ownerId: string,
  input: TaskInput,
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

export async function updateTaskForOwner(
  taskId: string,
  ownerId: string,
  input: TaskInput,
): Promise<Task | null> {
  const existing = await getTaskByIdForOwner(taskId, ownerId);
  if (!existing) {
    return null;
  }
  const updated: Task = {
    ...existing,
    ...input,
    id: existing.id,
    ownerId: existing.ownerId,
  };
  tasks.set(taskId, updated);
  return updated;
}

export async function deleteTaskForOwner(
  taskId: string,
  ownerId: string,
): Promise<boolean> {
  const existing = await getTaskByIdForOwner(taskId, ownerId);
  if (!existing) {
    return false;
  }
  return tasks.delete(taskId);
}
