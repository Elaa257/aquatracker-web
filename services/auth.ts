import {
  ChildProfile,
  ParentProfile,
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


export async function verify(): Promise<boolean> {
  await apiFetch("/auth/verify", {
    method: "GET",
    headers: await authHeader(),
  });
  return true;
}

export async function getProfile(): Promise<ProfileType | undefined> {
  const profile = await apiFetch<ProfileType>("/profile", {
    method: "GET",
    headers: await authHeader(),
  });

  if (!profile) {
    console.error(
      "Could not get profile",
    );
    return undefined;
  }

  return profile
}
