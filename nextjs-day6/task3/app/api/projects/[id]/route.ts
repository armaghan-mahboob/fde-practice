import { NextRequest, NextResponse } from "next/server";
import { updateProjectSchema } from "@/lib/validation";
import { getProjectById, updateProject, deleteProject } from "@/lib/projects";
import {
  validationError,
  conflictError,
  malformedJsonError,
  notFoundError,
  internalServerError,
} from "@/lib/errors";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const project = await getProjectById(id);
    if (!project) return notFoundError();
    return NextResponse.json({ data: project }, { status: 200 });
  } catch (error) {
    console.error("GET /api/projects/[id] failed:", error);
    return internalServerError();
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return malformedJsonError();
  }

  const parsed = updateProjectSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return validationError(flattened.fieldErrors, flattened.formErrors);
  }

  try {
    const { id } = await params;
    const result = await updateProject(id, parsed.data);
    if (result.notFound) return notFoundError();
    if (result.conflict) return conflictError();
    return NextResponse.json({ data: result.project }, { status: 200 });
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
    const result = await deleteProject(id);
    if (result.notFound) return notFoundError();
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("DELETE /api/projects/[id] failed:", error);
    return internalServerError();
  }
}
