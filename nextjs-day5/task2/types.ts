export type ProjectVisibility = "private" | "team" | "public";

export type ProjectInput = {
  name: string;
  description: string;
  budget: number;
  visibility: ProjectVisibility;
};

export type Project = ProjectInput & {
  id: string;
  ownerId: string;
};

export type CreateProjectFieldErrors = Partial<
  Record<keyof ProjectInput, string>
>;

export type CreateProjectResult =
  | {
      status: "idle";
      errors: CreateProjectFieldErrors;
      values: {
        name: string;
        description: string;
        budget: string;
        visibility: string;
      };
    }
  | {
      status: "error";
      errors: CreateProjectFieldErrors;
      values: {
        name: string;
        description: string;
        budget: string;
        visibility: string;
      };
    };
