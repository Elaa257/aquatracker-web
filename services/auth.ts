import {
  ProfileResponseType,
  ProfileType,
  Role,
} from "@/types/dto/UserProfile";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";
import { PerformanceData } from "@/types/dto/PerformanceData";

function mapRawPerformance(
  p: RawPerformance,
): PerformanceData & { memberName?: string } {
  return {
    id: p.performance_id,
    childId: p.child_id,
    memberName: p.child_name,
    type: p.type,
    date: p.date,
    swimStyle: p.swim_style,
    distanceM: p.distance_m,
    timeMS: p.time_ms,
    feedback: p.feedback ?? "",
  };
}
async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

type RawTrainer = {
  user_id: number;
  display_name: string;
  login_name: string;
};

type RawChecklistElement = {
  check_list_element_id: number;
  text?: string | null;
};

type RawChecklist = {
  check_list_id: number;
  group_id: number;
  name?: string | null;
  elements?: RawChecklistElement[];
};

type RawPerformance = {
  performance_id: number;
  child_id: number;
  child_name?: string;
  type: "training" | "competition";
  date: string;
  time_ms: number;
  distance_m: number;
  swim_style: string;
  feedback?: string | null;
};

type RawGoal = {
  goal_id: number;
  child_id: number;
  description?: string | null;
  status?: string | null;
  end_date?: string | null;
};

type RawGroup = {
  group_id?: number;
  id?: number;
  name: string;
  times?: string | null;
  trainer_id?: number | null;
  trainer?: RawTrainer;
  members?: RawUser[];
  check_list?: RawChecklist[];
};

type RawUser = {
  userId: number;
  club_id?: number | null;
  login_name: string;
  display_name: string;
  image_path?: string | null;
  role?: string | null;
  groups?: RawGroup[];
  club?: RawClub;
  children?: RawUser[];
  trainingData?: RawPerformance[];
  competitionData?: RawPerformance[];
  trainingGoals?: RawGoal[];
};

type RawClub = {
  club_id: number;
  name: string;
  email: string;
  phone?: string | null;
};

function buildProfile(raw: ProfileResponseType) {
  return {
    userId: raw.userId,
    loginName: raw.login_name,
    displayName: raw.display_name,
    imagePath: raw.image_path,
    club: raw.club,
  };
}

function resolveProfileType(profile: ProfileResponseType): ProfileType {
  switch (profile.role) {
    case "trainer":
      return {
        ...buildProfile(profile),
        role: Role.trainer,
        groups: profile.groups ?? [],
      };
    case "child":
      return {
        ...buildProfile(profile),
        role: Role.child,
        groups: profile.groups ?? [],
        trainingData: profile.trainingData.map(mapRawPerformance) ?? [],
        competitionData: profile.competitionData.map(mapRawPerformance) ?? [],
        trainingGoals: profile.trainingGoals ?? [],
      };
    case "parent":
      return {
        ...buildProfile(profile),
        role: Role.parent,
        children: (profile.children ?? []).map((child) => ({
          ...buildProfile(child),
          ...child,
          role: Role.child,
          trainingData: child.trainingData.map(mapRawPerformance) ?? [],
          competitionData: child.competitionData.map(mapRawPerformance) ?? [],
        })),
      };
    default:
      throw new Error(`Unknown role: ${profile.role}`);
  }
}

export async function verify(): Promise<boolean> {
  await apiFetch("/auth/verify", {
    method: "GET",
    headers: await authHeader(),
  });
  return true;
}

export async function getProfile(): Promise<ProfileType | undefined> {
  const raw = await apiFetch<ProfileResponseType>("/profile", {
    method: "GET",
    headers: await authHeader(),
  });

  if (!raw || Object.keys(raw).length === 0) {
    return undefined;
  }

  return resolveProfileType(raw);
}
