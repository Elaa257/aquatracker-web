import { ProfileType } from "@/types/dto/UserProfile";
import { apiClient } from "@/lib/actions";
import { getToken } from "@/lib/sessions";
import { AuthApi } from "../types";

export const auth: AuthApi = {
  async getProfile(): Promise<ProfileType | undefined> {
    return await apiClient("/auth/profile", {
      method: "GET",
      headers: { Authorization: `Bearer ${await getToken()}` },
    });
  },

  async verify(): Promise<boolean> {
    await apiClient("/auth/verify", {
      method: "GET",
      headers: { Authorization: `Bearer ${await getToken()}` },
    });
    return true;
  },
};
