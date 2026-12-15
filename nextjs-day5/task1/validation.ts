export type Topic = "support" | "sales" | "billing";

export type ContactFields = {
  name: string;
  email: string;
  topic: Topic | "";
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

export type ContactState =
  | {
      status: "idle";
      errors: FieldErrors;
      values: ContactFields;
      confirmation: null;
    }
  | {
      status: "error";
      errors: FieldErrors;
      values: ContactFields;
      confirmation: null;
    }
  | {
      status: "success";
      errors: FieldErrors;
      values: ContactFields;
      confirmation: string;
    };

export const ALLOWED_TOPICS: readonly Topic[] = [
  "support",
  "sales",
  "billing",
] as const;

export const initialContactFields: ContactFields = {
  name: "",
  email: "",
  topic: "",
  message: "",
};

export const initialContactState: ContactState = {
  status: "idle",
  errors: {},
  values: initialContactFields,
  confirmation: null,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactFields(
  input: Partial<Record<keyof ContactFields, unknown>>,
): { errors: FieldErrors; values: ContactFields } {
  const values: ContactFields = {
    name: typeof input.name === "string" ? input.name.trim() : "",
    email: typeof input.email === "string" ? input.email.trim() : "",
    topic:
      typeof input.topic === "string" &&
      ALLOWED_TOPICS.includes(input.topic as Topic)
        ? (input.topic as Topic)
        : "",
    message: typeof input.message === "string" ? input.message.trim() : "",
  };

  const errors: FieldErrors = {};

  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = "Name must be between 2 and 80 characters.";
  }

  if (!EMAIL_REGEX.test(values.email) || values.email.length > 254) {
    errors.email = "Enter a valid email address.";
  }

  if (
    typeof input.topic !== "string" ||
    !ALLOWED_TOPICS.includes(input.topic as Topic)
  ) {
    errors.topic = "Select a valid topic (support, sales, or billing).";
  }

  if (values.message.length < 10 || values.message.length > 1000) {
    errors.message = "Message must be between 10 and 1000 characters.";
  }

  return { errors, values };
}
