import { describe, it, expect } from "vitest";
import { POST } from "@/app/api/projects/route";
import { PATCH, GET } from "@/app/api/projects/[id]/route";
import { NextRequest } from "next/server";

describe("Negative API validation tests", () => {
  it("returns 400 for malformed JSON on POST", async () => {
    const req = new NextRequest("http://localhost:3000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{ invalid json",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error.code).toBe("MALFORMED_JSON");
  });

  it("returns 422 for name shorter than 3 characters", async () => {
    const req = new NextRequest("http://localhost:3000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "ab" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.error.code).toBe("VALIDATION_ERROR");
    expect(json.error.details.name).toBeDefined();
  });

  it("returns 422 for unknown/extra field on POST", async () => {
    const req = new NextRequest("http://localhost:3000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Valid Name", role: "admin" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 409 for duplicate project name on POST", async () => {
    const req = new NextRequest("http://localhost:3000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Inventory portal" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(409);
    const json = await res.json();
    expect(json.error.code).toBe("CONFLICT");
  });

  it("returns 400 for malformed JSON on PATCH", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/projects/generated-id",
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: "{ broken",
      },
    );
    const res = await PATCH(req, {
      params: Promise.resolve({ id: "generated-id" }),
    });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error.code).toBe("MALFORMED_JSON");
  });

  it("returns 422 for empty PATCH payload", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/projects/generated-id",
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      },
    );
    const res = await PATCH(req, {
      params: Promise.resolve({ id: "generated-id" }),
    });
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns 404 for missing project on GET", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/projects/missing-id",
    );
    const res = await GET(req, {
      params: Promise.resolve({ id: "missing-id" }),
    });
    expect(res.status).toBe(404);
    const json = await res.json();
    expect(json.error.code).toBe("NOT_FOUND");
  });
});
