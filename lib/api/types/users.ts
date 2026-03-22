import { ChildProfile, ProfileType } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";

export interface UsersApi {
  getAll(): Promise<ProfileType[]>;
  get(userId: number): Promise<ProfileType>;
  create(data: {
    loginName: string;
    displayName: string;
    password: string;
    role: string;
  }): Promise<ProfileType>;
  update(
    userId: number,
    data: ProfileType,
    currentPassword?: string,
  ): Promise<ProfileType | undefined>;
  delete(userId: number): Promise<boolean>;
  getChildren(userId: number): Promise<ChildProfile[]>;
  createChild(
    parentId: number,
    data: { loginName: string; displayName: string; password: string },
  ): Promise<ChildProfile>;
  getPerformances(userId: number): Promise<PerformanceData[]>;
  getChildrenPerformances(userId: number): Promise<PerformanceData[]>;
  uploadProfileImage(file: File): Promise<string>;
}
