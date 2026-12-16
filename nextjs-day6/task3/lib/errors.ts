import { NextResponse } from "next/server";

export function validationError(
  fieldErrors: Record<string, string[] | undefined>,
  formErrors: string[] = [],
) {
  const details: Record<string, string[]> = {};
  for (const [key, value] of Object.entries(fieldErrors)) {
    if (value && value.length > 0) details[key] = value;
  }
  if (formErrors.length > 0) details._form = formErrors;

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
    { error: { code: "CONFLICT", message } },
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
