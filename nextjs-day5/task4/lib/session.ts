import "server-only";

export type SessionUser = {
  id: string;
  role: "lead" | "member" | "admin";
  email: string;
};

export async function getTrustedSessionUser(): Promise<SessionUser> {
  return {
    id: "user_lead_1",
    role: "lead",
    email: "lead@example.com",
  };
}
