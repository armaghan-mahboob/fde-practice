export type TaskStatus = "todo" | "in_progress" | "done" | "blocked";

export type Task = {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
};

export type CreateTaskInput = {
  title: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
};

export type TaskFieldErrors = Partial<Record<keyof CreateTaskInput, string>>;

export type TaskFormValues = {
  title: string;
  description: string;
  dueDate: string;
  status: string;
};

export type ActionState =
  | {
      status: "idle";
      errors: TaskFieldErrors;
      values: TaskFormValues;
      message: string;
    }
  | {
      status: "error";
      errors: TaskFieldErrors;
      values: TaskFormValues;
      message: string;
    }
  | {
      status: "success";
      errors: TaskFieldErrors;
      values: TaskFormValues;
      message: string;
    };

export type StatusMutationResult =
  | { ok: true; message: string }
  | { ok: false; message: string };
