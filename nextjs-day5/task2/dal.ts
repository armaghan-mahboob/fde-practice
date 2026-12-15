import "server-only";
import type { Project, ProjectInput } from "./types";

const projects = new Map<string, Project>();

export async function insertProject(
  ownerId: string,
  input: ProjectInput,
): Promise<Project> {
  const id = `proj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const project: Project = {
    id,
    ownerId,
    ...input,
  };
  projects.set(id, project);
  return project;
}

export async function getProjectsByOwner(ownerId: string): Promise<Project[]> {
  return Array.from(projects.values()).filter((p) => p.ownerId === ownerId);
}

export async function getProjectByIdForOwner(
  projectId: string,
  ownerId: string,
): Promise<Project | null> {
  if (
    typeof projectId !== "string" ||
    !/^proj_[a-zA-Z0-9_]+$/.test(projectId)
  ) {
    return null;
  }
  const project = projects.get(projectId);
  if (!project || project.ownerId !== ownerId) {
    return null;
  }
  return project;
}
