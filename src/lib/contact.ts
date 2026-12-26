export type ContactField = "name" | "email" | "message";

export type ContactState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<ContactField, string>>;
      formError?: string;
    }
  | { status: "sent"; delivery: "webhook" }
  | { status: "sent"; delivery: "mailto"; href: string };

export const initialContactState: ContactState = { status: "idle" };
