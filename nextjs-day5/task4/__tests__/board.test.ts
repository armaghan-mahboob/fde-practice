import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createBoardTaskAction,
  updateTaskStatusAction,
} from "@/lib/board/actions";
import {
  getTaskByIdForOwner,
  insertTask,
  listTasksByOwner,
} from "@/lib/board/dal";
import { validateCreateTask, validateStatus } from "@/lib/board/validation";

const revalidatePathMock = vi.fn();
const updateTagMock = vi.fn();

vi.mock("next/cache", () => ({
  revalidatePath: (path: string) => revalidatePathMock(path),
  updateTag: (tag: string) => updateTagMock(tag),
}));

describe("Task 4 - ProjectFlow Task Board with Optimistic Updates", () => {
  beforeEach(() => {
    revalidatePathMock.mockClear();
    updateTagMock.mockClear();
  });

  it("validates create task arguments", () => {
    const invalid = validateCreateTask({
      title: "A",
      description: "x".repeat(1001),
      dueDate: "bad",
      status: "unknown",
    });
    expect(invalid.data).toBeUndefined();
    expect(invalid.errors.title).toBeDefined();
    expect(invalid.errors.description).toBeDefined();
    expect(invalid.errors.dueDate).toBeDefined();
    expect(invalid.errors.status).toBeDefined();

    const valid = validateCreateTask({
      title: "Ship board",
      description: "Optimistic status",
      dueDate: "2026-12-25",
      status: "in_progress",
    });
    expect(valid.data).toEqual({
      title: "Ship board",
      description: "Optimistic status",
      dueDate: "2026-12-25",
      status: "in_progress",
    });
  });

  it("validates status arguments strictly", () => {
    expect(validateStatus("todo")).toBe("todo");
    expect(validateStatus("done")).toBe("done");
    expect(validateStatus("hacked")).toBeNull();
    expect(validateStatus(null)).toBeNull();
  });

  it("creates a task, revalidates board, and updates tag", async () => {
    const fd = new FormData();
    fd.set("title", "New board task");
    fd.set("description", "Created from form");
    fd.set("dueDate", "2026-12-28");
    fd.set("status", "todo");

    const res = await createBoardTaskAction(
      {
        status: "idle",
        errors: {},
        values: { title: "", description: "", dueDate: "", status: "" },
        message: "",
      },
      fd,
    );

    expect(res.status).toBe("success");
    expect(revalidatePathMock).toHaveBeenCalledWith("/board");
    expect(updateTagMock).toHaveBeenCalledWith("projectflow-board");

    const tasks = await listTasksByOwner("user_lead_1");
    expect(tasks.some((t) => t.title === "New board task")).toBe(true);
  });

  it("updates status for owned task and returns structured result", async () => {
    const created = await insertTask("user_lead_1", {
      title: "Status target",
      description: "Change me",
      dueDate: "2026-12-29",
      status: "todo",
    });

    const res = await updateTaskStatusAction(created.id, "done");

    expect(res).toEqual({ ok: true, message: "Status updated." });
    expect(revalidatePathMock).toHaveBeenCalledWith("/board");
    expect(updateTagMock).toHaveBeenCalledWith("projectflow-board");

    const updated = await getTaskByIdForOwner(created.id, "user_lead_1");
    expect(updated?.status).toBe("done");
  });

  it("rejects invalid identifiers and invalid statuses without changing data", async () => {
    const created = await insertTask("user_lead_1", {
      title: "Protected task",
      description: "Must stay todo",
      dueDate: "2026-12-30",
      status: "todo",
    });

    const badId = await updateTaskStatusAction("../etc/passwd", "done");
    expect(badId.ok).toBe(false);

    const badStatus = await updateTaskStatusAction(created.id, "deleted");
    expect(badStatus.ok).toBe(false);

    const unchanged = await getTaskByIdForOwner(created.id, "user_lead_1");
    expect(unchanged?.status).toBe("todo");
  });

  it("rejects status update for another user's task", async () => {
    const otherTask = await insertTask("other_user", {
      title: "Other user task",
      description: "Forbidden",
      dueDate: "2026-12-31",
      status: "todo",
    });

    const res = await updateTaskStatusAction(otherTask.id, "done");
    expect(res.ok).toBe(false);
    expect(
      await getTaskByIdForOwner(otherTask.id, "other_user"),
    ).not.toBeNull();
  });
});
