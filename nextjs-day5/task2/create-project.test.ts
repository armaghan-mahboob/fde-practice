import { beforeEach, describe, expect, it, vi } from "vitest";
import { createProjectAction } from "@/app/projects/actions";
import { getProjectByIdForOwner, getProjectsByOwner } from "@/lib/projects/dal";
import { validateProjectInput } from "@/lib/projects/validation";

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

describe("Task 2 - Create Project", () => {
  beforeEach(() => {
    redirectMock.mockClear();
    revalidatePathMock.mockClear();
  });

  it("validates invalid input", () => {
    const result = validateProjectInput({
      name: "A",
      description: "x".repeat(501),
      budget: "-10",
      visibility: "invalid",
    });

    expect(result.data).toBeUndefined();
    expect(result.errors.name).toBeDefined();
    expect(result.errors.description).toBeDefined();
    expect(result.errors.budget).toBeDefined();
    expect(result.errors.visibility).toBeDefined();
  });

  it("rejects invalid data without redirecting", async () => {
    const formData = new FormData();
    formData.set("name", "A");
    formData.set("description", "desc");
    formData.set("budget", "100");
    formData.set("visibility", "private");

    const res = await createProjectAction(
      {
        status: "idle",
        errors: {},
        values: { name: "", description: "", budget: "", visibility: "" },
      },
      formData,
    );

    expect(res.status).toBe("error");
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("creates project using trusted session owner and ignores supplied ownerId/role", async () => {
    const formData = new FormData();
    formData.set("name", "Alpha");
    formData.set("description", "Valid description");
    formData.set("budget", "5000");
    formData.set("visibility", "team");
    formData.set("ownerId", "attacker_1");
    formData.set("role", "admin");

    await expect(
      createProjectAction(
        {
          status: "idle",
          errors: {},
          values: { name: "", description: "", budget: "", visibility: "" },
        },
        formData,
      ),
    ).rejects.toThrow(/NEXT_REDIRECT/);

    expect(revalidatePathMock).toHaveBeenCalledWith("/projects");
    expect(redirectMock).toHaveBeenCalledWith(
      expect.stringMatching(/^\/projects\/proj_/),
    );

    const redirectUrl = redirectMock.mock.calls[0][0];
    const projectId = redirectUrl.replace("/projects/", "");
    const project = await getProjectByIdForOwner(projectId, "user_trusted_1");
    expect(project).not.toBeNull();
    expect(project?.ownerId).toBe("user_trusted_1");
    expect(await getProjectByIdForOwner(projectId, "attacker_1")).toBeNull();
    expect((await getProjectsByOwner("user_trusted_1")).length).toBeGreaterThan(
      0,
    );
  });

  it("rejects invalid route identifiers when reading details", async () => {
    const project = await getProjectByIdForOwner(
      "../../etc/passwd",
      "user_trusted_1",
    );
    expect(project).toBeNull();
  });
});
