export const PERMISSIONS = [
  {
    key: "readings.read.own",
    name: "Read own log",
    description: "View baselines, readings, and filed gaps for the signed-in person.",
  },
  {
    key: "readings.write.own",
    name: "Edit own log",
    description: "Set your baseline and add, update, or remove your own readings.",
  },
  {
    key: "readings.read.all",
    name: "Read every log",
    description: "View readings and filed gaps for every person on this install.",
  },
  {
    key: "readings.write.all",
    name: "Edit every log",
    description: "Add, update, and remove readings for any person, and set their baseline.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and role assignment.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its log. Admins only. Staff cannot delete users.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff cannot edit roles.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the BEAT_GAP queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due BEAT_GAP jobs and enqueue a gap for a reading.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the gapEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.readings",
    name: "Export every log",
    description: "Download a CSV of every person's readings and filed gaps.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["readings.read.own", "readings.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
