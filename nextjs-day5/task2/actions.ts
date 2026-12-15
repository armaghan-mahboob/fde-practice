"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createProjectService } from "@/lib/projects/service";
import {
  initialFormValues,
  validateProjectInput,
} from "@/lib/projects/validation";
import type { CreateProjectResult } from "@/lib/projects/types";

export async function createProjectAction(
  _prevState: CreateProjectResult,
  formData: FormData,
): Promise<CreateProjectResult> {
  const raw = {
    name: formData.get("name"),
    description: formData.get("description"),
    budget: formData.get("budget"),
    visibility: formData.get("visibility"),
  };

  const { errors, values, data } = validateProjectInput(raw);

  if (!data) {
    return {
      status: "error",
      errors,
      values,
    };
  }

  const project = await createProjectService(data);

  revalidatePath("/projects");
  redirect(`/projects/${project.id}`);
}
