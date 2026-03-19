import { ProfileType, ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { apiClient, authApiClient } from "./client";
import {
  IApi,
  RegisterInput,
  AuthResult,
  AuthUser,
  AddPerformanceInput,
} from "./types";

export class Api implements IApi {
  // Auth

  async register(data: RegisterInput): Promise<AuthResult> {
    return apiClient(`/auth/register/${data.role}`, {
      method: "POST",
      body: JSON.stringify({
        login_name: data.login_name,
        display_name: data.display_name,
        password: data.password,
        hasAccepted: data.hasAccepted,
      }),
    });
  }

  async login(login_name: string, password: string): Promise<AuthResult> {
    return apiClient("/auth/login", {
      method: "POST",
      body: JSON.stringify({ login_name, password }),
    });
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    return authApiClient("/auth/profile", { method: "GET" });
  }

  // Profile

  async getCurrentUserProfile(): Promise<ProfileType | undefined> {
    return authApiClient("/auth/profile", { method: "GET" });
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async uploadProfileImage(_: File): Promise<string> {
    throw new Error("Not implemented");
  }

  async updateProfile(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _: ProfileType,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    __?: string,
  ): Promise<ProfileType | undefined> {
    throw new Error("Not implemented");
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteProfile(_: number): Promise<boolean> {
    throw new Error("Not implemented");
  }

  // Groups

  async getGroupMembers(groupId: number): Promise<ChildProfile[]> {
    return authApiClient(`/groups/${groupId}/members`, { method: "GET" });
  }

  async addGroupMember(groupId: number, userId: number): Promise<void> {
    await authApiClient(`/groups/${groupId}/members`, {
      method: "POST",
      body: JSON.stringify({ user_id: userId }),
    });
  }

  async removeGroupMember(groupId: number, userId: number): Promise<void> {
    await authApiClient(`/groups/${groupId}/members/${userId}`, {
      method: "DELETE",
    });
  }

  // Performances

  async getChildPerformances(userId: number): Promise<PerformanceData[]> {
    return authApiClient(`/users/${userId}/performances`, { method: "GET" });
  }

  async getGroupPerformances(groupId: number): Promise<PerformanceData[]> {
    return authApiClient(`/groups/${groupId}/performances`, { method: "GET" });
  }

  async addPerformanceToTraining(
    trainingId: number,
    data: AddPerformanceInput,
  ): Promise<PerformanceData> {
    return authApiClient(`/trainings/${trainingId}/performances`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }
}
