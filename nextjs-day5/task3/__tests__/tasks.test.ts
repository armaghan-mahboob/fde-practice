import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createTaskAction,
  deleteTaskAction,
  updateTaskAction,
} from "@/app/tasks/action";
import {
  getTaskByIdForOwner,
  insertTask,
  listTasksByOwner,
} from "@/lib/tasks/dal";
import { parseTaskFormData, validateTaskInput } from "@/lib/tasks/validation";

const redirectMock = vi.fn((url: string) => {
  throw new Error(`NEXT_REDIRECT:${url}`);
});
const revalidatePathMock = vi.fn();

vi.mock("next/navigation", () => ({
  redirect: (url: string) => redirectMock(url),
  notFound: vi.fn(),
}));

vi.mock("next/cache", () => ({
  revalidatePath: (path: string) => revalidatePathMock(path),
}));

describe("Task 3 - Task CRUD", () => {
  beforeEach(() => {
    redirectMock.mockClear();
    revalidatePathMock.mockClear();
  });

  it("validates title, date, and status", () => {
    const result = validateTaskInput({
      title: "A",
      description: "x".repeat(1001),
      dueDate: "not-a-date",
      status: "invalid",
    });

    expect(result.data).toBeUndefined();
    expect(result.errors.title).toBeDefined();
    expect(result.errors.description).toBeDefined();
    expect(result.errors.dueDate).toBeDefined();
    expect(result.errors.status).toBeDefined();
  });

  it("creates a task and redirects", async () => {
    const formData = new FormData();
    formData.set("title", "Prepare delivery");
    formData.set("description", "Pack and dispatch");
    formData.set("dueDate", "2026-12-20");
    formData.set("status", "todo");

    await expect(
      createTaskAction(
        {
          status: "idle",
          errors: {},
          values: { title: "", description: "", dueDate: "", status: "" },
          message: "",
        },
        formData,
      ),
    ).rejects.toThrow(/NEXT_REDIRECT/);

    expect(revalidatePathMock).toHaveBeenCalledWith("/tasks");
    expect(redirectMock).toHaveBeenCalledWith(
      expect.stringMatching(/^\/tasks\/task_/),
    );
  });

  it("updates a task while preserving ID and revalidates paths", async () => {
    const created = await insertTask("user_trusted_1", {
      title: "Initial",
      description: "Initial desc",
      dueDate: "2026-12-20",
      status: "todo",
    });

    const formData = new FormData();
    formData.set("id", created.id);
    formData.set("title", "Updated title");
    formData.set("description", "Updated desc");
    formData.set("dueDate", "2026-12-25");
    formData.set("status", "in_progress");

    await expect(
      updateTaskAction(
        {
          status: "idle",
          errors: {},
          values: { title: "", description: "", dueDate: "", status: "" },
          message: "",
        },
        formData,
      ),
    ).rejects.toThrow(/NEXT_REDIRECT/);

    expect(revalidatePathMock).toHaveBeenCalledWith("/tasks");
    expect(revalidatePathMock).toHaveBeenCalledWith(`/tasks/${created.id}`);
    expect(redirectMock).toHaveBeenCalledWith(`/tasks/${created.id}`);

    const updated = await getTaskByIdForOwner(created.id, "user_trusted_1");
    expect(updated?.id).toBe(created.id);
    expect(updated?.title).toBe("Updated title");
    expect(updated?.status).toBe("in_progress");
  });

  it("leaves data unchanged on invalid update input", async () => {
    const created = await insertTask("user_trusted_1", {
      title: "Keep unchanged",
      description: "Original",
      dueDate: "2026-12-20",
      status: "todo",
    });

    const formData = new FormData();
    formData.set("id", created.id);
    formData.set("title", "");
    formData.set("description", "Bad");
    formData.set("dueDate", "bad-date");
    formData.set("status", "invalid");

    const res = await updateTaskAction(
      {
        status: "idle",
        errors: {},
        values: { title: "", description: "", dueDate: "", status: "" },
        message: "",
      },
      formData,
    );

    expect(res.status).toBe("error");
    expect(redirectMock).not.toHaveBeenCalled();

    const unchanged = await getTaskByIdForOwner(created.id, "user_trusted_1");
    expect(unchanged?.title).toBe("Keep unchanged");
  });

  it("deletes only the selected owned task", async () => {
    const taskA = await insertTask("user_trusted_1", {
      title: "Task A",
      description: "Desc A",
      dueDate: "2026-12-20",
      status: "todo",
    });
    const taskB = await insertTask("user_trusted_1", {
      title: "Task B",
      description: "Desc B",
      dueDate: "2026-12-20",
      status: "todo",
    });

    const formData = new FormData();
    formData.set("id", taskA.id);

    const res = await deleteTaskAction(
      { status: "idle", message: "" },
      formData,
    );

    expect(res.status).toBe("success");
    expect(revalidatePathMock).toHaveBeenCalledWith("/tasks");
    expect(await getTaskByIdForOwner(taskA.id, "user_trusted_1")).toBeNull();
    expect(
      await getTaskByIdForOwner(taskB.id, "user_trusted_1"),
    ).not.toBeNull();
    expect(
      (await listTasksByOwner("user_trusted_1")).some((t) => t.id === taskB.id),
    ).toBe(true);
  });

  it("denies update/delete for tasks owned by another user", async () => {
    const otherUserTask = await insertTask("other_user", {
      title: "Secret task",
      description: "Not yours",
      dueDate: "2026-12-20",
      status: "todo",
    });

    const updateForm = new FormData();
    updateForm.set("id", otherUserTask.id);
    updateForm.set("title", "Hacked title");
    updateForm.set("description", "Hacked");
    updateForm.set("dueDate", "2026-12-21");
    updateForm.set("status", "done");

    const updateRes = await updateTaskAction(
      {
        status: "idle",
        errors: {},
        values: { title: "", description: "", dueDate: "", status: "" },
        message: "",
      },
      updateForm,
    );
    expect(updateRes.status).toBe("error");

    const deleteForm = new FormData();
    deleteForm.set("id", otherUserTask.id);
    const deleteRes = await deleteTaskAction(
      { status: "idle", message: "" },
      deleteForm,
    );
    expect(deleteRes.status).toBe("error");

    expect(
      await getTaskByIdForOwner(otherUserTask.id, "other_user"),
    ).not.toBeNull();
  });

  it("parses FormData safely", () => {
    const fd = new FormData();
    fd.set("title", "  Trimmed  ");
    fd.set("status", "done");
    const parsed = parseTaskFormData(fd);
    expect(parsed.title).toBe("Trimmed");
    expect(parsed.status).toBe("done");
  });
});
