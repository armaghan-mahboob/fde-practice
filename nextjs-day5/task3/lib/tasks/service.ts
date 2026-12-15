import "server-only";
import { getTrustedSessionUser } from "@/lib/session";
import {
  deleteTaskForOwner,
  getTaskByIdForOwner,
  insertTask,
  listTasksByOwner,
  updateTaskForOwner,
} from "./dal";
import type { Task, TaskInput } from "./types";

export async function createTask(input: TaskInput): Promise<Task> {
  const user = await getTrustedSessionUser();
  return insertTask(user.id, input);
}

export async function updateTask(
  taskId: string,
  input: TaskInput,
): Promise<Task | null> {
  const user = await getTrustedSessionUser();
  return updateTaskForOwner(taskId, user.id, input);
}

export async function deleteTask(taskId: string): Promise<boolean> {
  const user = await getTrustedSessionUser();
  return deleteTaskForOwner(taskId, user.id);
}

export async function getOwnedTask(taskId: string): Promise<Task | null> {
  const user = await getTrustedSessionUser();
  return getTaskByIdForOwner(taskId, user.id);
}

export async function getOwnedTasks(): Promise<Task[]> {
  const user = await getTrustedSessionUser();
  return listTasksByOwner(user.id);
}
