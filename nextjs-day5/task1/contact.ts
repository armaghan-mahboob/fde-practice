"use server";

import {
  type ContactState,
  initialContactFields,
  validateContactFields,
} from "@/lib/validation";

export async function submitContactForm(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  try {
    const raw = {
      name: formData.get("name"),
      email: formData.get("email"),
      topic: formData.get("topic"),
      message: formData.get("message"),
    };

    const { errors, values } = validateContactFields(raw);

    if (Object.keys(errors).length > 0) {
      return {
        status: "error",
        errors,
        values,
        confirmation: null,
      };
    }

    // Do not log message content.
    return {
      status: "success",
      errors: {},
      values: initialContactFields,
      confirmation: "Thank you! Your message has been received.",
    };
  } catch {
    return {
      status: "error",
      errors: { message: "Unable to submit the form right now." },
      values: initialContactFields,
      confirmation: null,
    };
  }
}
