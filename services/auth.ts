import {
  ChildProfile,
  ParentProfile,
  UserProfileResponse,
  ProfileResponseType,
  ProfileType,
  Role,
  TrainerProfile,
} from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { Club } from "@/types/dto/Club";
import { PerformanceData } from "@/types/dto/PerformanceData";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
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
  user_id: number;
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

function mapPerformance(p: RawPerformance): PerformanceData {
  return {
    id: p.performance_id,
    childId: p.child_id,
    swimStyle: p.swim_style ?? "",
    distanceM: p.distance_m ?? 0,
    timeMS: p.time_ms ?? 0,
    feedback: p.feedback ?? "",
    training: p.training_id
      ? {
        id: p.training_id,
        date: p.training_date ?? "",
        group: { group_id: p.training_group_id } as TrainingGroup,
      }
      : undefined,
    competition: p.competition_id
      ? {
        id: p.competition_id,
        date: p.competition_date ?? "",
        startTime: p.competition_start_time ?? "",
        endTime: p.competition_end_time ?? "",
        club: { club_id: p.competition_club_id } as Club,
      }
      : undefined,
  };
}

function mapGoal(g: RawGoal): TrainingGoal {
  return {
    id: g.goal_id,
    childId: g.child_id,
    description: g.description ?? "",
    endDate: g.end_date ?? "",
    status: g.status === "completed",
  };
}


function buildProfile(raw: ProfileResponseType): ProfileType {
  return {
    loginName: raw.login_name,
    displayName: raw.display_name,
    imagePath: raw.image_path,
    club: raw.club,
    ...raw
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
    cache: 'no-cache',
  });

  console.log("[DEBUG] Daten vom RICHTIGEN Profile-Endpunkt:", raw);

  if (!raw || Object.keys(raw).length === 0) {
    console.error(
      "Profil-Daten sind leer - check den ProfileController im Backend!",
    );
    return undefined;
  }

  return buildProfile(raw);
}
