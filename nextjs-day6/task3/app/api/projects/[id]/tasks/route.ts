import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { listTasks, createTask } from "@/lib/projects";
import {
  validationError,
  malformedJsonError,
  notFoundError,
  internalServerError,
} from "@/lib/errors";

const createTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Too small: expected string to have >=3 characters")
      .max(150, "Too big: expected string to have <=150 characters"),
    completed: z.boolean().optional(),
  })
  .strict();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const result = await listTasks(id);
    if (result.notFound) return notFoundError();
    return NextResponse.json({ data: result.tasks }, { status: 200 });
  } catch (error) {
    console.error("GET /api/projects/[id]/tasks failed:", error);
    return internalServerError();
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return malformedJsonError();
  }

  const parsed = createTaskSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return validationError(flattened.fieldErrors, flattened.formErrors);
  }

  try {
    const { id } = await params;
    const result = await createTask(id, parsed.data);
    if (result.notFound) return notFoundError();
    return NextResponse.json({ data: result.task }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects/[id]/tasks failed:", error);
    return internalServerError();
  }
}
