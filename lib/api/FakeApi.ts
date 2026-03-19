import { ProfileType, ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import {
  IApi,
  RegisterInput,
  AuthResult,
  AuthUser,
  AddPerformanceInput,
  PostScope,
  CreatePostData,
} from "./types";
import { Post } from "@/types/dto/Post";
import {
  fakeTrainer,
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainingGroup1,
  fakeTrainingGroup2,
  fakePerformances1,
  fakePerformances2,
  fakeVerbandPosts,
  fakeVereinPosts,
  fakeGruppePosts,
  fakeReportedPosts,
} from "./testData";
import { getToken } from "@/lib/sessions";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const fakeUserMap: Record<string, ProfileType> = {
  [fakeTrainer.loginName]: fakeTrainer,
  [fakeChild1.loginName]: fakeChild1,
  [fakeChild2.loginName]: fakeChild2,
  [fakeParentProfile.loginName]: fakeParentProfile,
};

function buildToken(profile: ProfileType): string {
  const payload = Buffer.from(
    JSON.stringify({
      loginName: profile.loginName,
      displayName: profile.displayName,
      userId: profile.userId,
      role: profile.role,
      exp: 9999999999,
    }),
  )
    .toString("base64")
    .replace(/=/g, "");
  return `eyJhbGciOiJub25lIn0.${payload}.fake`;
}

function toAuthUser(profile: ProfileType): AuthUser {
  return {
    login_name: profile.loginName,
    display_name: profile.displayName,
    userId: profile.userId,
    role: profile.role,
  };
}

async function currentProfile(): Promise<ProfileType | null> {
  const token = await getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString(),
    );
    return fakeUserMap[payload.loginName] ?? null;
  } catch {
    return null;
  }
}

export class FakeApi implements IApi {
  private bulletinPosts: Record<string, Post[]> = {
    verband: [...fakeVerbandPosts],
    verein: [...fakeVereinPosts],
    ...Object.fromEntries(
      Object.entries(fakeGruppePosts).map(([id, posts]) => [
        `gruppe_${id}`,
        [...posts],
      ]),
    ),
  };
  private reportedPosts: Post[] = [...fakeReportedPosts];

  private allProfiles: ProfileType[] = [
    fakeTrainer,
    fakeChild1,
    fakeChild2,
    fakeParentProfile,
  ];
  private allGroups = [fakeTrainingGroup1, fakeTrainingGroup2];
  private allChildren: ChildProfile[] = [fakeChild1, fakeChild2];
  private allPerformances: PerformanceData[] = [
    ...fakePerformances1,
    ...fakePerformances2,
  ];

  // Auth

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async register(_: RegisterInput): Promise<AuthResult> {
    const profile = fakeTrainer;
    return { token: buildToken(profile), user: toAuthUser(profile) };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async login(login_name: string, _: string): Promise<AuthResult> {
    const profile = fakeUserMap[login_name] ?? fakeTrainer;
    return { token: buildToken(profile), user: toAuthUser(profile) };
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    const profile = await currentProfile();
    return profile ? toAuthUser(profile) : null;
  }

  // Profile

  async getCurrentUserProfile(): Promise<ProfileType | undefined> {
    await delay(300);
    return (await currentProfile()) ?? undefined;
  }

  async uploadProfileImage(file: File): Promise<string> {
    await delay(500);
    return URL.createObjectURL(file);
  }

  async updateProfile(
    updatedProfile: ProfileType,
  ): Promise<ProfileType | undefined> {
    await delay(500);
    const index = this.allProfiles.findIndex(
      (p) => p.userId === updatedProfile.userId,
    );
    if (index === -1) return undefined;
    this.allProfiles[index] = { ...this.allProfiles[index], ...updatedProfile };
    return this.allProfiles[index];
  }

  async deleteProfile(userId: number): Promise<boolean> {
    await delay(500);
    const index = this.allProfiles.findIndex((p) => p.userId === userId);
    if (index === -1) return false;
    this.allProfiles.splice(index, 1);
    return true;
  }

  // Groups

  async getGroupMembers(groupId: number): Promise<ChildProfile[]> {
    await delay(200);
    const group = this.allGroups.find((g) => g.id === groupId);
    return group?.members ?? [];
  }

  async addGroupMember(groupId: number, userId: number): Promise<void> {
    await delay(300);
    const group = this.allGroups.find((g) => g.id === groupId);
    const child = this.allChildren.find((c) => c.userId === userId);
    if (group && child && !group.members.find((m) => m.userId === userId)) {
      group.members.push(child);
    }
  }

  async removeGroupMember(groupId: number, userId: number): Promise<void> {
    await delay(300);
    const group = this.allGroups.find((g) => g.id === groupId);
    if (group) {
      group.members = group.members.filter((m) => m.userId !== userId);
    }
  }

  // Performances

  async getChildPerformances(userId: number): Promise<PerformanceData[]> {
    await delay(200);
    return this.allPerformances.filter((p) => p.childId === userId);
  }

  async getGroupPerformances(groupId: number): Promise<PerformanceData[]> {
    await delay(200);
    const group = this.allGroups.find((g) => g.id === groupId);
    if (!group) return [];
    const memberIds = group.members.map((m) => m.userId);
    return this.allPerformances.filter((p) => memberIds.includes(p.childId));
  }

  // Bulletin Board

  async getPosts(scope: PostScope, id?: number): Promise<Post[]> {
    await delay(200);
    const key = scope === "gruppe" ? `gruppe_${id}` : scope;
    return this.bulletinPosts[key] ?? [];
  }

  async getReportedPosts(): Promise<Post[]> {
    await delay(200);
    return [...this.reportedPosts];
  }

  async reportPost(postId: number): Promise<void> {
    await delay(200);
    for (const posts of Object.values(this.bulletinPosts)) {
      const post = posts.find((p) => p.id === postId);
      if (post && !this.reportedPosts.find((r) => r.id === postId)) {
        this.reportedPosts.unshift(post);
        return;
      }
    }
  }

  async createPost(
    scope: PostScope,
    data: CreatePostData,
    id?: number,
  ): Promise<Post> {
    await delay(300);
    const profile = await currentProfile();
    const post: Post = {
      id: Date.now(),
      title: data.title,
      content: data.content,
      createdBy: profile?.displayName ?? "Unbekannt",
      poll: data.poll,
    };
    const key = scope === "gruppe" ? `gruppe_${id}` : scope;
    if (!this.bulletinPosts[key]) this.bulletinPosts[key] = [];
    this.bulletinPosts[key].unshift(post);
    return post;
  }

  async addPerformanceToTraining(
    trainingId: number,
    data: AddPerformanceInput,
  ): Promise<PerformanceData> {
    await delay(300);
    const newPerformance: PerformanceData = {
      id: Date.now(),
      childId: data.child_id,
      training: {
        id: trainingId,
        group: fakeTrainingGroup1,
        date: new Date().toLocaleDateString("de-DE"),
      },
      competition: undefined,
      swimStyle: data.swim_style ?? "",
      distanceM: data.distance_m ?? 0,
      timeMS: data.time_ms ?? 0,
      feedback: data.feedback ?? "",
    };
    this.allPerformances.push(newPerformance);
    return newPerformance;
  }
}
