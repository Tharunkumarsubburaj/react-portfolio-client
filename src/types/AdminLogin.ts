
export interface AdminLoginData {
  id?: number;
  name?: string;
  emailid?: string;
  password?: string;
}

export type AdminLoginStatus = "idle" | "loading" | "succeeded" | "failed";

export interface AdminLoginState {
  contactData: AdminLoginData | null;
  status: AdminLoginStatus;
  error: string | null;
}