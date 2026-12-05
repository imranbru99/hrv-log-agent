export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnGap: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type FiledGap = {
  baselineMs: number;
  todayMs: number;
  gapMs: number;
  shareSuggested: boolean;
  line: string;
};
