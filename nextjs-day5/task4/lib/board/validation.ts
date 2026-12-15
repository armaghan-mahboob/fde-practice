import type {
  CreateTaskInput,
  TaskFieldErrors,
  TaskFormValues,
  TaskStatus,
} from "./types";

export const ALLOWED_STATUSES: readonly TaskStatus[] = [
  "todo",
  "in_progress",
  "done",
  "blocked",
] as const;

export const initialTaskValues: TaskFormValues = {
  title: "",
  description: "",
  dueDate: "",
  status: "todo",
};

export function readString(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export function validateCreateTask(
  raw: Partial<Record<keyof CreateTaskInput, unknown>>,
): {
  errors: TaskFieldErrors;
  values: TaskFormValues;
  data?: CreateTaskInput;
} {
  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const description =
    typeof raw.description === "string" ? raw.description.trim() : "";
  const dueDate = typeof raw.dueDate === "string" ? raw.dueDate.trim() : "";
  const status = typeof raw.status === "string" ? raw.status.trim() : "";

  const errors: TaskFieldErrors = {};

  if (title.length < 2 || title.length > 100) {
    errors.title = "Title must be 2 to 100 characters.";
  }

  if (description.length > 1000) {
    errors.description = "Description must be 1000 characters or fewer.";
  }

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(dueDate) ||
    Number.isNaN(Date.parse(dueDate))
  ) {
    errors.dueDate = "Due date must be a valid YYYY-MM-DD date.";
  }

  if (!ALLOWED_STATUSES.includes(status as TaskStatus)) {
    errors.status = "Status must be todo, in_progress, done, or blocked.";
  }

  const values: TaskFormValues = {
    title,
    description,
    dueDate,
    status,
  };

  if (Object.keys(errors).length > 0) {
    return { errors, values };
  }

  return {
    errors: {},
    values,
    data: {
      title,
      description,
      dueDate,
      status: status as TaskStatus,
    },
  };
}

export function validateStatus(status: unknown): TaskStatus | null {
  if (typeof status !== "string") return null;
  const trimmed = status.trim();
  if (!ALLOWED_STATUSES.includes(trimmed as TaskStatus)) return null;
  return trimmed as TaskStatus;
}

export function isValidTaskId(id: unknown): id is string {
  return typeof id === "string" && /^task_[a-zA-Z0-9_]+$/.test(id);
}
