import { ProfileType, ChildProfile } from "@/types/dto/UserProfile";
import { PerformanceData } from "@/types/dto/PerformanceData";
import {
  IApi,
  RegisterInput,
  AuthResult,
  AuthUser,
  AddPerformanceInput,
} from "./types";
import {
  fakeTrainer,
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainingGroup1,
  fakeTrainingGroup2,
  fakePerformances1,
  fakePerformances2,
} from "./testData";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const payload = Buffer.from(
  JSON.stringify({
    loginName: fakeTrainer.loginName,
    displayName: fakeTrainer.displayName,
    userId: fakeTrainer.userId,
    role: fakeTrainer.role,
    exp: 9999999999,
  }),
).toString("base64");

const FAKE_TOKEN = `eyJhbGciOiJub25lIn0.${payload}.fake`;

const fakeAuthUser: AuthUser = {
  login_name: fakeTrainer.loginName,
  display_name: fakeTrainer.displayName,
  userId: fakeTrainer.userId,
  role: fakeTrainer.role,
};

export class FakeApi implements IApi {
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

  async register(_data: RegisterInput): Promise<AuthResult> {
    return { token: FAKE_TOKEN, user: fakeAuthUser };
  }

  async login(_login_name: string, _password: string): Promise<AuthResult> {
    return { token: FAKE_TOKEN, user: fakeAuthUser };
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    return fakeAuthUser;
  }

  // Profile

  async getCurrentUserProfile(): Promise<ProfileType | undefined> {
    await delay(300);
    return fakeTrainer;
  }

  async uploadProfileImage(file: File): Promise<string> {
    await delay(500);
    return URL.createObjectURL(file);
  }

  async updateProfile(updatedProfile: ProfileType): Promise<ProfileType | undefined> {
    await delay(500);
    const index = this.allProfiles.findIndex((p) => p.userId === updatedProfile.userId);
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

  async addPerformanceToTraining(trainingId: number, data: AddPerformanceInput): Promise<PerformanceData> {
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
