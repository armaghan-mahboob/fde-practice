"use server";

import { revalidatePath, updateTag } from "next/cache";
import { getTrustedSessionUser } from "@/lib/session";
import { BOARD_CACHE_TAG, insertTask, updateTaskStatusForOwner } from "./dal";
import type { ActionState, StatusMutationResult } from "./types";
import {
  initialTaskValues,
  isValidTaskId,
  validateCreateTask,
  validateStatus,
} from "./validation";

export async function createBoardTaskAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const raw = {
      title: formData.get("title"),
      description: formData.get("description"),
      dueDate: formData.get("dueDate"),
      status: formData.get("status"),
    };

    const { errors, values, data } = validateCreateTask(raw);

    if (!data) {
      return {
        status: "error",
        errors,
        values,
        message: "Please correct the highlighted fields.",
      };
    }

    const user = await getTrustedSessionUser();
    await insertTask(user.id, data);

    updateTag(BOARD_CACHE_TAG);
    revalidatePath("/board");

    return {
      status: "success",
      errors: {},
      values: initialTaskValues,
      message: "Task created.",
    };
  } catch {
    return {
      status: "error",
      errors: {},
      values: initialTaskValues,
      message: "Unable to create task.",
    };
  }
}

export async function updateTaskStatusAction(
  taskId: unknown,
  status: unknown,
): Promise<StatusMutationResult> {
  try {
    if (!isValidTaskId(taskId)) {
      return { ok: false, message: "Invalid task identifier." };
    }

    const validatedStatus = validateStatus(status);
    if (!validatedStatus) {
      return { ok: false, message: "Invalid task status." };
    }

    const user = await getTrustedSessionUser();
    const updated = await updateTaskStatusForOwner(
      taskId,
      user.id,
      validatedStatus,
    );

    if (!updated) {
      return { ok: false, message: "Task not found or access denied." };
    }

    updateTag(BOARD_CACHE_TAG);
    revalidatePath("/board");

    return { ok: true, message: "Status updated." };
  } catch {
    return { ok: false, message: "Unable to update status." };
  }
}
