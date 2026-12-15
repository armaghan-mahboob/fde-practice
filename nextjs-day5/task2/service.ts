import "server-only";
import { getTrustedSessionUser } from "@/lib/session";
import { insertProject } from "./dal";
import type { Project, ProjectInput } from "./types";

export async function createProjectService(
  input: ProjectInput,
): Promise<Project> {
  const sessionUser = await getTrustedSessionUser();
  return insertProject(sessionUser.id, input);
}
