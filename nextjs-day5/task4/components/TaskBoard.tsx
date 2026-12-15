"use client";

import { useActionState, useOptimistic, useTransition } from "react";
import {
  createBoardTaskAction,
  updateTaskStatusAction,
} from "@/lib/board/actions";
import type { ActionState, Task, TaskStatus } from "@/lib/board/types";
import { ALLOWED_STATUSES } from "@/lib/board/validation";

type TaskBoardProps = {
  initialTasks: Task[];
};

type OptimisticAction =
  | { type: "status"; taskId: string; status: TaskStatus }
  | { type: "add"; task: Task };

const initialFormState: ActionState = {
  status: "idle",
  errors: {},
  values: { title: "", description: "", dueDate: "", status: "todo" },
  message: "",
};

export function TaskBoard({ initialTasks }: TaskBoardProps) {
  const [optimisticTasks, applyOptimistic] = useOptimistic(
    initialTasks,
    (current: Task[], action: OptimisticAction): Task[] => {
      if (action.type === "status") {
        return current.map((t) =>
          t.id === action.taskId ? { ...t, status: action.status } : t,
        );
      }
      if (action.type === "add") {
        return [...current, action.task];
      }
      return current;
    },
  );

  const [isPending, startTransition] = useTransition();
  const [statusError, setStatusError] = useStateSafe("");
  const [formState, formAction, formPending] = useActionState(
    createBoardTaskAction,
    initialFormState,
  );

  function onStatusChange(taskId: string, nextStatus: TaskStatus) {
    setStatusError("");
    startTransition(async () => {
      applyOptimistic({ type: "status", taskId, status: nextStatus });
      const res = await updateTaskStatusAction(taskId, nextStatus);
      if (!res.ok) {
        setStatusError(res.message);
      }
    });
  }

  return (
    <section aria-label="Task board">
      <form action={formAction} noValidate aria-label="Create task">
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={formState.values.title}
            aria-invalid={Boolean(formState.errors.title)}
            aria-describedby={
              formState.errors.title ? "title-error" : undefined
            }
            disabled={formPending}
          />
          {formState.errors.title && (
            <p id="title-error" role="alert">
              {formState.errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={formState.values.description}
            aria-invalid={Boolean(formState.errors.description)}
            aria-describedby={
              formState.errors.description ? "description-error" : undefined
            }
            disabled={formPending}
          />
          {formState.errors.description && (
            <p id="description-error" role="alert">
              {formState.errors.description}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            defaultValue={formState.values.dueDate}
            aria-invalid={Boolean(formState.errors.dueDate)}
            aria-describedby={
              formState.errors.dueDate ? "dueDate-error" : undefined
            }
            disabled={formPending}
          />
          {formState.errors.dueDate && (
            <p id="dueDate-error" role="alert">
              {formState.errors.dueDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            defaultValue={formState.values.status || "todo"}
            aria-invalid={Boolean(formState.errors.status)}
            aria-describedby={
              formState.errors.status ? "status-error" : undefined
            }
            disabled={formPending}
          >
            <option value="todo">To do</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
            <option value="blocked">Blocked</option>
          </select>
          {formState.errors.status && (
            <p id="status-error" role="alert">
              {formState.errors.status}
            </p>
          )}
        </div>

        <button type="submit" disabled={formPending}>
          {formPending ? "Creating..." : "Create task"}
        </button>

        <p aria-live="polite" role="status">
          {formState.message}
        </p>
      </form>

      {statusError && (
        <p role="alert" aria-live="assertive">
          {statusError}
        </p>
      )}

      <ul aria-label="Tasks">
        {optimisticTasks.map((task) => (
          <li key={task.id}>
            <article>
              <h2>{task.title}</h2>
              <p>{task.description}</p>
              <p>Due: {task.dueDate}</p>
              <label htmlFor={`status-${task.id}`}>
                Status for {task.title}
              </label>
              <select
                id={`status-${task.id}`}
                value={task.status}
                onChange={(e) =>
                  onStatusChange(task.id, e.target.value as TaskStatus)
                }
                disabled={isPending}
              >
                {ALLOWED_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useState } from "react";
function useStateSafe(initial: string) {
  return useState(initial);
}
