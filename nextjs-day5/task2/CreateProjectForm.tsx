"use client";

import { useActionState } from "react";
import { createProjectAction } from "@/app/projects/actions";
import type { CreateProjectResult } from "@/lib/projects/types";

const initialState: CreateProjectResult = {
  status: "idle",
  errors: {},
  values: {
    name: "",
    description: "",
    budget: "",
    visibility: "",
  },
};

export function CreateProjectForm() {
  const [state, formAction, isPending] = useActionState(
    createProjectAction,
    initialState,
  );

  return (
    <form action={formAction} noValidate aria-label="Create project">
      <div>
        <label htmlFor="name">Project name</label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={state.values.name}
          aria-invalid={Boolean(state.errors.name)}
          aria-describedby={state.errors.name ? "name-error" : undefined}
          disabled={isPending}
        />
        {state.errors.name && (
          <p id="name-error" role="alert">
            {state.errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={state.values.description}
          aria-invalid={Boolean(state.errors.description)}
          aria-describedby={
            state.errors.description ? "description-error" : undefined
          }
          disabled={isPending}
        />
        {state.errors.description && (
          <p id="description-error" role="alert">
            {state.errors.description}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="budget">Budget</label>
        <input
          id="budget"
          name="budget"
          type="number"
          min="0"
          step="0.01"
          defaultValue={state.values.budget}
          aria-invalid={Boolean(state.errors.budget)}
          aria-describedby={state.errors.budget ? "budget-error" : undefined}
          disabled={isPending}
        />
        {state.errors.budget && (
          <p id="budget-error" role="alert">
            {state.errors.budget}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="visibility">Visibility</label>
        <select
          id="visibility"
          name="visibility"
          defaultValue={state.values.visibility}
          aria-invalid={Boolean(state.errors.visibility)}
          aria-describedby={
            state.errors.visibility ? "visibility-error" : undefined
          }
          disabled={isPending}
        >
          <option value="">Select visibility</option>
          <option value="private">Private</option>
          <option value="team">Team</option>
          <option value="public">Public</option>
        </select>
        {state.errors.visibility && (
          <p id="visibility-error" role="alert">
            {state.errors.visibility}
          </p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create project"}
      </button>
    </form>
  );
}
