import { describe, expect, it, vi } from "vitest";
import { submitContactForm } from "@/app/actions/contact";
import { initialContactState, validateContactFields } from "@/lib/validation";

describe("validateContactFields", () => {
  it("returns errors for invalid fields", () => {
    const { errors } = validateContactFields({
      name: "A",
      email: "invalid-email",
      topic: "unknown",
      message: "short",
    });

    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.topic).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("accepts valid fields", () => {
    const { errors, values } = validateContactFields({
      name: "Jane Doe",
      email: "jane@example.com",
      topic: "support",
      message: "This is a valid support message.",
    });

    expect(errors).toEqual({});
    expect(values).toEqual({
      name: "Jane Doe",
      email: "jane@example.com",
      topic: "support",
      message: "This is a valid support message.",
    });
  });

  it("enforces name and message length boundaries", () => {
    const { errors } = validateContactFields({
      name: "A".repeat(81),
      email: "jane@example.com",
      topic: "billing",
      message: "A".repeat(1001),
    });

    expect(errors.name).toBeDefined();
    expect(errors.message).toBeDefined();
  });
});

describe("submitContactForm server action", () => {
  it("returns structured field errors on invalid FormData", async () => {
    const formData = new FormData();
    formData.set("name", "J");
    formData.set("email", "bad");
    formData.set("topic", "other");
    formData.set("message", "tiny");

    const result = await submitContactForm(initialContactState, formData);

    expect(result.status).toBe("error");
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.topic).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it("returns confirmation on valid FormData without logging content", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const formData = new FormData();
    formData.set("name", "Jane Doe");
    formData.set("email", "jane@example.com");
    formData.set("topic", "sales");
    formData.set("message", "I would like a quote for your service.");

    const result = await submitContactForm(initialContactState, formData);

    expect(result.status).toBe("success");
    expect(result.confirmation).toBeTruthy();
    expect(result.errors).toEqual({});
    expect(logSpy).not.toHaveBeenCalled();

    logSpy.mockRestore();
  });
});
