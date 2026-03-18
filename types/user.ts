import { Role } from "@/types/dto/UserProfile";

export type User = {
  login_name: string;
  display_name: string;
  userId?: string;
  role: Role;
};
