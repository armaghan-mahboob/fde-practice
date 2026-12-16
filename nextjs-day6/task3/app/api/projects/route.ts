import { NextRequest, NextResponse } from "next/server";
import { createProjectSchema } from "@/lib/validation";
import { listProjects, createProject } from "@/lib/projects";
import {
  validationError,
  conflictError,
  malformedJsonError,
  internalServerError,
} from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit")) || 10),
    );
    const q = searchParams.get("q") || undefined;

    const result = await listProjects({ page, limit, q });
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/projects failed:", error);
    return internalServerError();
  }
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return malformedJsonError();
  }

  const parsed = createProjectSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return validationError(flattened.fieldErrors, flattened.formErrors);
  }

  try {
    const result = await createProject(parsed.data);
    if (result.conflict) return conflictError();
    return NextResponse.json({ data: result.project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects failed:", error);
    return internalServerError();
  }
}
