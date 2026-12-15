import type {
  TaskFieldErrors,
  TaskFormValues,
  TaskInput,
  TaskStatus,
} from "./types";

export const ALLOWED_TASK_STATUSES: readonly TaskStatus[] = [
  "todo",
  "in_progress",
  "done",
  "blocked",
] as const;

export const initialTaskValues: TaskFormValues = {
  title: "",
  description: "",
  dueDate: "",
  status: "",
};

export function parseTaskFormData(formData: FormData) {
  const read = (key: string) => {
    const val = formData.get(key);
    return typeof val === "string" ? val.trim() : "";
  };

  return {
    id: read("id"),
    title: read("title"),
    description: read("description"),
    dueDate: read("dueDate"),
    status: read("status"),
  };
}

export function validateTaskInput(
  raw: Partial<Record<keyof TaskInput | "id", unknown>>,
): {
  errors: TaskFieldErrors;
  values: TaskFormValues;
  data?: TaskInput;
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
    errors.dueDate = "Due date must be a valid date in YYYY-MM-DD format.";
  }

  if (!ALLOWED_TASK_STATUSES.includes(status as TaskStatus)) {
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
