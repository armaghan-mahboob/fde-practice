import { NextRequest, NextResponse } from "next/server";
import { updateProjectSchema } from "@/lib/validation";
import {
  projects,
  sanitizeProject,
  validationError,
  conflictError,
  malformedJsonError,
  notFoundError,
  internalServerError,
} from "@/lib/projects";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
      return notFoundError();
    }

    return NextResponse.json(
      { data: sanitizeProject(project) },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/projects/[id] failed:", error);
    return internalServerError();
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return notFoundError();
  }

  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return malformedJsonError();
  }

  const parsed = updateProjectSchema.safeParse(rawBody);

  if (!parsed.success) {
    return validationError(parsed.error.flatten().fieldErrors);
  }

  try {
    if (parsed.data.name !== undefined) {
      const duplicate = projects.some(
        (p) =>
          p.id !== id &&
          p.name.toLowerCase() === parsed.data.name!.toLowerCase(),
      );

      if (duplicate) {
        return conflictError();
      }
      project.name = parsed.data.name;
    }

    if (parsed.data.description !== undefined) {
      project.description = parsed.data.description;
    }

    if (parsed.data.status !== undefined) {
      project.status = parsed.data.status;
    }

    return NextResponse.json(
      { data: sanitizeProject(project) },
      { status: 200 },
    );
  } catch (error) {
    console.error("PATCH /api/projects/[id] failed:", error);
    return internalServerError();
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const index = projects.findIndex((p) => p.id === id);

    if (index === -1) {
      return notFoundError();
    }

    projects.splice(index, 1);

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("DELETE /api/projects/[id] failed:", error);
    return internalServerError();
  }
}
