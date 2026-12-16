import { prisma } from "@/lib/prisma";
import type { Project, Task } from "@/lib/generated/prisma/client";

export type ProjectWithTasks = Project & { tasks: Task[] };

export function sanitizeProject(project: Project) {
  return {
    id: project.id,
    name: project.name,
    description: project.description,
    status: project.status,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}

export async function listProjects(options: {
  page: number;
  limit: number;
  q?: string;
}) {
  const { page, limit, q } = options;
  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { description: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [total, projects] = await Promise.all([
    prisma.project.count({ where }),
    prisma.project.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return {
    data: projects.map(sanitizeProject),
    meta: { page, limit, total },
  };
}

export async function getProjectById(id: string) {
  const project = await prisma.project.findUnique({
    where: { id },
    include: { tasks: { orderBy: { createdAt: "asc" } } },
  });
  if (!project) return null;
  return {
    ...sanitizeProject(project),
    tasks: project.tasks,
  };
}

export async function createProject(input: {
  name: string;
  description?: string;
  status?: "active" | "archived";
}) {
  const existing = await prisma.project.findFirst({
    where: { name: { equals: input.name, mode: "insensitive" } },
  });
  if (existing) return { conflict: true as const };

  const project = await prisma.project.create({
    data: {
      name: input.name,
      description: input.description ?? "",
      status: input.status ?? "active",
    },
  });

  return { conflict: false as const, project: sanitizeProject(project) };
}

export async function updateProject(
  id: string,
  input: {
    name?: string;
    description?: string;
    status?: "active" | "archived";
  },
) {
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) return { notFound: true as const };

  if (input.name !== undefined) {
    const duplicate = await prisma.project.findFirst({
      where: {
        id: { not: id },
        name: { equals: input.name, mode: "insensitive" },
      },
    });
    if (duplicate) return { conflict: true as const, notFound: false as const };
  }

  const project = await prisma.project.update({
    where: { id },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined
        ? { description: input.description }
        : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
    },
  });

  return {
    notFound: false as const,
    conflict: false as const,
    project: sanitizeProject(project),
  };
}

export async function deleteProject(id: string) {
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) return { notFound: true as const };

  await prisma.project.delete({ where: { id } });
  return { notFound: false as const };
}

export async function listTasks(projectId: string) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return { notFound: true as const };

  const tasks = await prisma.task.findMany({
    where: { projectId },
    orderBy: { createdAt: "asc" },
  });
  return { notFound: false as const, tasks };
}

export async function createTask(
  projectId: string,
  input: { title: string; completed?: boolean },
) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) return { notFound: true as const };

  const task = await prisma.task.create({
    data: {
      projectId,
      title: input.title,
      completed: input.completed ?? false,
    },
  });
  return { notFound: false as const, task };
}

export async function updateTask(
  projectId: string,
  taskId: string,
  input: { title?: string; completed?: boolean },
) {
  const task = await prisma.task.findFirst({
    where: { id: taskId, projectId },
  });
  if (!task) return { notFound: true as const };

  const updated = await prisma.task.update({
    where: { id: taskId },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.completed !== undefined ? { completed: input.completed } : {}),
    },
  });
  return { notFound: false as const, task: updated };
}

export async function deleteTask(projectId: string, taskId: string) {
  const task = await prisma.task.findFirst({
    where: { id: taskId, projectId },
  });
  if (!task) return { notFound: true as const };

  await prisma.task.delete({ where: { id: taskId } });
  return { notFound: false as const };
}

export async function createProjectWithTasks(input: {
  name: string;
  description?: string;
  status?: "active" | "archived";
  tasks: { title: string }[];
}) {
  const existing = await prisma.project.findFirst({
    where: { name: { equals: input.name, mode: "insensitive" } },
  });
  if (existing) return { conflict: true as const };

  const project = await prisma.$transaction(async (tx) => {
    const created = await tx.project.create({
      data: {
        name: input.name,
        description: input.description ?? "",
        status: input.status ?? "active",
      },
    });

    for (const task of input.tasks) {
      await tx.task.create({
        data: {
          projectId: created.id,
          title: task.title,
        },
      });
    }

    return tx.project.findUniqueOrThrow({
      where: { id: created.id },
      include: { tasks: true },
    });
  });

  return { conflict: false as const, project };
}
