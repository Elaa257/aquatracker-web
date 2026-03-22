import { ProfileType } from "@/types/dto/UserProfile";

export interface AuthApi {
  getProfile(): Promise<ProfileType | undefined>;
  verify(): Promise<boolean>;
}
