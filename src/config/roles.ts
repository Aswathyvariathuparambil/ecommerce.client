export const ROLES = {
  GUEST: "Guest",
  CUSTOMER: "Customer",
  ADMIN: "Admin",
} as const;

export type Role =
  (typeof ROLES)[keyof typeof ROLES];