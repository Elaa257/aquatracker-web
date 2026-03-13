import { ChildProfile, ParentProfile, Profile } from "@/types/dto/UserData";
import {
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
  fakeTrainer,
} from "@/app/api/testData";

// --- Alle Fake-Profile als Array ---
const allProfiles: Profile[] = [
  fakeTrainer,
  fakeChild1,
  fakeChild2,
  fakeParentProfile,
];

// --- Hilfsfunktion: simuliertes Delay ---
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// --- API ---

export async function getUserById(id: number): Promise<Profile | undefined> {
  await delay(300);
  return allProfiles.find((p) => p.userId === id);
}
export async function getChildrenForParent(
  id: number,
): Promise<ChildProfile[]> {
  await delay(300);
  const parent = allProfiles.find(
    (p) => p.userId === id && p.role === "parent",
  ) as ParentProfile | undefined;
  return parent?.children ?? [];
}

export async function getTrainingData(
  id: number,
): Promise<ChildProfile["trainingData"] | undefined> {
  await delay(300);
  const child = allProfiles.find(
    (p) => p.userId === id && p.role === "child",
  ) as ChildProfile | undefined;
  return child?.trainingData;
}
