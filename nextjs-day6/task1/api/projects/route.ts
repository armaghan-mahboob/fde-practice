import { NextRequest, NextResponse } from "next/server";
import { projects, type Project } from "@/lib/projects";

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
    const data = filtered.slice(start, start + limit);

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
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 400 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as unknown as {
      name?: string;
      description?: string;
      status?: string;
    };

    if (!body || typeof body.name !== "string" || !body.name.trim()) {
      return NextResponse.json(
        { error: "Project name is required" },
        { status: 400 },
      );
    }

    const newProject: Project = {
      id: crypto.randomUUID(),
      name: body.name.trim(),
      description: typeof body.description === "string" ? body.description : "",
      status: typeof body.status === "string" ? body.status : "active",
    };

    projects.push(newProject);

    return NextResponse.json({ data: newProject }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}
