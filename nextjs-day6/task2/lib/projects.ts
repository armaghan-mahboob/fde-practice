import { NextResponse } from "next/server";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "archived";
  internalSecret?: string;
}

export const projects: Project[] = [
  {
    id: "generated-id",
    name: "Inventory portal",
    description: "Track stock",
    status: "active",
  },
];

export function sanitizeProject(project: Project) {
  return {
    id: project.id,
    name: project.name,
    description: project.description,
    status: project.status,
  };
}

export function validationError(details: Record<string, string[]>) {
  return NextResponse.json(
    {
      error: {
        code: "VALIDATION_ERROR",
        message: "Check the submitted fields.",
        details,
      },
    },
    { status: 422 },
  );
}

export function conflictError(
  message = "Project with this name already exists",
) {
  return NextResponse.json(
    {
      error: {
        code: "CONFLICT",
        message,
      },
    },
    { status: 409 },
  );
}

export function malformedJsonError() {
  return NextResponse.json(
    {
      error: {
        code: "MALFORMED_JSON",
        message: "Request body must be valid JSON.",
      },
    },
    { status: 400 },
  );
}

export function notFoundError() {
  return NextResponse.json(
    {
      error: {
        code: "NOT_FOUND",
        message: "Project not found",
      },
    },
    { status: 404 },
  );
}

export function internalServerError() {
  return NextResponse.json(
    {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred.",
      },
    },
    { status: 500 },
  );
}
