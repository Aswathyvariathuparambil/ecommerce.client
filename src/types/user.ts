export interface User {
  id: number;

  name: string;

  email: string;

  role: "USER" | "ADMIN";

  // optional fields for profile system
  phone?: string;

  avatarUrl?: string;

  createdAt?: string;
}