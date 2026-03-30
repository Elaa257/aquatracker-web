import {
  ProfileResponseType,
  ProfileType,
  Role,
} from "@/types/dto/UserProfile";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/client";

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
  training_id?: number | null;
  competition_id?: number | null;
  time_ms?: number | null;
  distance_m?: number | null;
  swim_style?: string | null;
  feedback?: string | null;
  training_date?: string;
  training_group_id?: number;
  competition_date?: string;
  competition_start_time?: string;
  competition_end_time?: string;
  competition_club_id?: number;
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
    id: g.group_id ?? g.id ?? 0,
    name: g.name,
    times: g.times ?? "",
    trainer,
    checkList: (g.check_list || []).map((cl) => ({
      id: cl.check_list_id,
      groupId: cl.group_id,
      name: cl.name ?? "",
      elements: (cl.elements || []).map((e) => ({
        id: e.check_list_element_id,
        checkListElementId: e.check_list_element_id,
        text: e.text ?? "",
      })),
    })),
    members: [],
  };
}

async function buildProfile(raw: RawUser): Promise<ProfileType> {
  const club: Club | undefined = raw.club ? mapClub(raw.club) : undefined;

  const base = {
    userId: raw.userId,
    loginName: raw.login_name,
    displayName: raw.display_name,
    imagePath: raw.image_path,
    club: raw.club,
    ...raw,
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
        trainingData: profile.trainingData ?? [],
        competitionData: profile.competitionData ?? [],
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
