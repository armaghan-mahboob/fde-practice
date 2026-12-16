import { NextRequest, NextResponse } from "next/server";
import { createProjectSchema } from "@/lib/validation";
import {
  projects,
  sanitizeProject,
  validationError,
  conflictError,
  malformedJsonError,
  internalServerError,
  type Project,
} from "@/lib/projects";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit")) || 10),
    );
    const q = searchParams.get("q")?.toLowerCase() || "";

    const filtered = q
      ? projects.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q),
        )
      : projects;

    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit).map(sanitizeProject);

    return NextResponse.json(
      {
        data,
        meta: {
          page,
          limit,
          total: filtered.length,
        },
      },
      { status: 200 },
    );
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
    return validationError(parsed.error.flatten().fieldErrors);
  }

  try {
    const duplicate = projects.some(
      (p) => p.name.toLowerCase() === parsed.data.name.toLowerCase(),
    );

    if (duplicate) {
      return conflictError();
    }

    const newProject: Project = {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      description: parsed.data.description ?? "",
      status: parsed.data.status ?? "active",
    };

    projects.push(newProject);

    return NextResponse.json(
      { data: sanitizeProject(newProject) },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/projects failed:", error);
    return internalServerError();
  }
}
