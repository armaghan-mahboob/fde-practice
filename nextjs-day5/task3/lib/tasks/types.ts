export type TaskStatus = "todo" | "in_progress" | "done" | "blocked";

export type TaskInput = {
  title: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
};

export type Task = TaskInput & {
  id: string;
  ownerId: string;
};

export type TaskFieldErrors = Partial<Record<keyof TaskInput, string>>;

export type TaskFormValues = {
  title: string;
  description: string;
  dueDate: string;
  status: string;
};

export type TaskActionResult =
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

export type DeleteTaskResult = {
  status: "idle" | "error" | "success";
  message: string;
};
