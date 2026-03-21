export interface ContactData {
  id?: number;
  name?: string;
  emailid?: string;
  message?: string;
}

export type ContactStatus = "idle" | "loading" | "succeeded" | "failed";

export interface ContactState {
  contactData: ContactData | null;
  status: ContactStatus;
  error: string | null;
}