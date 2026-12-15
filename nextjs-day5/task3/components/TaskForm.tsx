"use client";

import { useActionState } from "react";
import { createTaskAction, updateTaskAction } from "@/app/tasks/actions";
import type { TaskActionResult, TaskFormValues } from "@/lib/tasks/types";

type TaskFormProps = {
  mode: "create" | "edit";
  taskId?: string;
  initialValues?: TaskFormValues;
};

export function TaskForm({ mode, taskId, initialValues }: TaskFormProps) {
  const action = mode === "edit" ? updateTaskAction : createTaskAction;

  const initialState: TaskActionResult = {
    status: "idle",
    errors: {},
    values: initialValues ?? {
      title: "",
      description: "",
      dueDate: "",
      status: "",
    },
    message: "",
  };

  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form
      action={formAction}
      noValidate
      aria-label={mode === "edit" ? "Edit task" : "Create task"}
    >
      {mode === "edit" && taskId && (
        <input type="hidden" name="id" value={taskId} />
      )}

      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={state.values.title}
          aria-invalid={Boolean(state.errors.title)}
          aria-describedby={state.errors.title ? "title-error" : undefined}
          disabled={isPending}
        />
        {state.errors.title && (
          <p id="title-error" role="alert">
            {state.errors.title}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={state.values.description}
          aria-invalid={Boolean(state.errors.description)}
          aria-describedby={
            state.errors.description ? "description-error" : undefined
          }
          disabled={isPending}
        />
        {state.errors.description && (
          <p id="description-error" role="alert">
            {state.errors.description}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="dueDate">Due date</label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          defaultValue={state.values.dueDate}
          aria-invalid={Boolean(state.errors.dueDate)}
          aria-describedby={state.errors.dueDate ? "dueDate-error" : undefined}
          disabled={isPending}
        />
        {state.errors.dueDate && (
          <p id="dueDate-error" role="alert">
            {state.errors.dueDate}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          defaultValue={state.values.status}
          aria-invalid={Boolean(state.errors.status)}
          aria-describedby={state.errors.status ? "status-error" : undefined}
          disabled={isPending}
        >
          <option value="">Select status</option>
          <option value="todo">To do</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
          <option value="blocked">Blocked</option>
        </select>
        {state.errors.status && (
          <p id="status-error" role="alert">
            {state.errors.status}
          </p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending
          ? mode === "edit"
            ? "Updating..."
            : "Creating..."
          : mode === "edit"
            ? "Update task"
            : "Create task"}
      </button>

      <p aria-live="polite" role="status">
        {state.message}
      </p>
    </form>
  );
}
