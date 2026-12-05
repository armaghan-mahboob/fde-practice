// lib/data.ts
export type Project = {
  id: string;
  name: string;
  status: "Active" | "Completed" | "On Hold";
  description: string;
};

export const projects: Project[] = [
  {
    id: "pr-1",
    name: "Website Redesign",
    status: "Active",
    description: "Complete overhaul of the marketing site.",
  },
  {
    id: "pr-2",
    name: "Mobile App v2",
    status: "Completed",
    description: "Adding new features to the iOS and Android apps.",
  },
];
