"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createTask, deleteTask, updateTask } from "@/lib/tasks/service";
import {
  initialTaskValues,
  parseTaskFormData,
  validateTaskInput,
} from "@/lib/tasks/validation";
import type { DeleteTaskResult, TaskActionResult } from "@/lib/tasks/types";

export async function createTaskAction(
  _prevState: TaskActionResult,
  formData: FormData,
): Promise<TaskActionResult> {
  try {
    const raw = parseTaskFormData(formData);
    const { errors, values, data } = validateTaskInput(raw);

    if (!data) {
      return {
        status: "error",
        errors,
        values,
        message: "Please correct the highlighted fields.",
      };
    }

    const task = await createTask(data);
    revalidatePath("/tasks");
    redirect(`/tasks/${task.id}`);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: unknown }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) {
      throw error;
    }

    return {
      status: "error",
      errors: {},
      values: initialTaskValues,
      message: "Unable to save task. Please try again.",
    };
  }
}

export async function updateTaskAction(
  _prevState: TaskActionResult,
  formData: FormData,
): Promise<TaskActionResult> {
  try {
    const raw = parseTaskFormData(formData);
    const taskId = raw.id;
    const { errors, values, data } = validateTaskInput(raw);

    if (!taskId) {
      return {
        status: "error",
        errors: {
          ...errors,
          title: errors.title ?? "Task identifier is required.",
        },
        values,
        message: "Please correct the highlighted fields.",
      };
    }

    if (!data) {
      return {
        status: "error",
        errors,
        values,
        message: "Please correct the highlighted fields.",
      };
    }

    const updated = await updateTask(taskId, data);
    if (!updated) {
      return {
        status: "error",
        errors: {},
        values,
        message: "Task not found or access denied.",
      };
    }

    revalidatePath("/tasks");
    revalidatePath(`/tasks/${updated.id}`);
    redirect(`/tasks/${updated.id}`);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: unknown }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) {
      throw error;
    }

    return {
      status: "error",
      errors: {},
      values: initialTaskValues,
      message: "Unable to update task. Please try again.",
    };
  }
}

export async function deleteTaskAction(
  _prevState: DeleteTaskResult,
  formData: FormData,
): Promise<DeleteTaskResult> {
  try {
    const idVal = formData.get("id");
    const taskId = typeof idVal === "string" ? idVal.trim() : "";

    if (!taskId) {
      return {
        status: "error",
        message: "Task identifier is required.",
      };
    }

    const deleted = await deleteTask(taskId);
    if (!deleted) {
      return {
        status: "error",
        message: "Task not found or access denied.",
      };
    }

    revalidatePath("/tasks");
    revalidatePath(`/tasks/${taskId}`);
    return {
      status: "success",
      message: "Task deleted successfully.",
    };
  } catch {
    return {
      status: "error",
      message: "Unable to delete task. Please try again.",
    };
  }
}
