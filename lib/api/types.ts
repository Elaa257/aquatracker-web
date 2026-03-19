import { ProfileType, ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { Role } from "@/types/dto/UserProfile";
import { Post } from "@/types/dto/Post";
import { Poll } from "@/types/dto/Poll";

export type PostScope = "verband" | "verein" | "gruppe";

export interface CreatePostData {
  title: string;
  content: string;
  poll?: Poll;
}

export interface RegisterInput {
  login_name: string;
  display_name: string;
  password: string;
  role: string;
  hasAccepted: boolean;
}

export interface AuthUser {
  login_name: string;
  display_name: string;
  userId: number;
  role: Role;
}

export interface AuthResult {
  token: string;
  user: AuthUser;
}

export interface AddPerformanceInput {
  child_id: number;
  time_ms?: number;
  distance_m?: number;
  swim_style?: string;
  feedback?: string;
}

export interface IApi {
  // Auth
  register(data: RegisterInput): Promise<AuthResult>;
  login(login_name: string, password: string): Promise<AuthResult>;
  getCurrentUser(): Promise<AuthUser | null>;

  // Profile
  getCurrentUserProfile(): Promise<ProfileType | undefined>;
  uploadProfileImage(file: File): Promise<string>;
  updateProfile(
    profile: ProfileType,
    currentPassword?: string,
  ): Promise<ProfileType | undefined>;
  deleteProfile(userId: number): Promise<boolean>;

  // Groups
  getGroupMembers(groupId: number): Promise<ChildProfile[]>;
  addGroupMember(groupId: number, userId: number): Promise<void>;
  removeGroupMember(groupId: number, userId: number): Promise<void>;

  // Performances
  getChildPerformances(userId: number): Promise<PerformanceData[]>;
  getGroupPerformances(groupId: number): Promise<PerformanceData[]>;
  addPerformanceToTraining(
    trainingId: number,
    data: AddPerformanceInput,
  ): Promise<PerformanceData>;

  // Bulletin Board
  getPosts(scope: PostScope, id?: number): Promise<Post[]>;
  createPost(
    scope: PostScope,
    data: CreatePostData,
    id?: number,
  ): Promise<Post>;
  getReportedPosts(): Promise<Post[]>;
  reportPost(postId: number): Promise<void>;
}
