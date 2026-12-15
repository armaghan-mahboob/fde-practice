"use client";

import { useActionState, useState } from "react";
import { deleteTaskAction } from "@/app/tasks/actions";
import type { DeleteTaskResult } from "@/lib/tasks/types";

const initialState: DeleteTaskResult = {
  status: "idle",
  message: "",
};

export function DeleteTaskForm({ taskId }: { taskId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, isPending] = useActionState(
    deleteTaskAction,
    initialState,
  );

  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)}>
        Delete task
      </button>
    );
  }

  return (
    <form action={formAction} aria-label="Confirm delete task">
      <input type="hidden" name="id" value={taskId} />
      <p>Are you sure you want to delete this task?</p>
      <button type="submit" disabled={isPending}>
        {isPending ? "Deleting..." : "Confirm delete"}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        disabled={isPending}
      >
        Cancel
      </button>
      <p aria-live="polite" role="status">
        {state.message}
      </p>
    </form>
  );
}
