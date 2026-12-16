import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateTask, deleteTask } from "@/lib/projects";
import {
  validationError,
  malformedJsonError,
  notFoundError,
  internalServerError,
} from "@/lib/errors";

const updateTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Too small: expected string to have >=3 characters")
      .max(150, "Too big: expected string to have <=150 characters")
      .optional(),
    completed: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; taskId: string }> },
) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return malformedJsonError();
  }

  const parsed = updateTaskSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return validationError(flattened.fieldErrors, flattened.formErrors);
  }

  try {
    const { id, taskId } = await params;
    const result = await updateTask(id, taskId, parsed.data);
    if (result.notFound) return notFoundError();
    return NextResponse.json({ data: result.task }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/projects/[id]/tasks/[taskId] failed:", error);
    return internalServerError();
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; taskId: string }> },
) {
  try {
    const { id, taskId } = await params;
    const result = await deleteTask(id, taskId);
    if (result.notFound) return notFoundError();
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("DELETE /api/projects/[id]/tasks/[taskId] failed:", error);
    return internalServerError();
  }
}
