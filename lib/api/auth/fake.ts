import { ProfileType, Role } from "@/types/dto/UserProfile";
import { fakeParentProfile, fakeTrainer, fakeChild1 } from "../testData";
import { getToken } from "@/lib/sessions";
import { AuthApi } from "./types";

async function getLoggedInFakeProfile(): Promise<ProfileType> {
  try {
    const token = await getToken();
    const payload = JSON.parse(atob(token.split(".")[1]));
    const role: string = payload.role ?? "";
    if (role === Role.parent) return fakeParentProfile;
    if (role === Role.child) return fakeChild1;
    return fakeTrainer;
  } catch {
    return fakeTrainer;
  }
}

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const auth: AuthApi = {
  async getProfile(): Promise<ProfileType | undefined> {
    await delay(300);
    return await getLoggedInFakeProfile();
  },

  async verify(): Promise<boolean> {
    await delay(100);
    return true;
  },
};
