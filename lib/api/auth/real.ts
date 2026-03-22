import {
  ChildProfile,
  ParentProfile,
  ProfileType,
  Role,
  TrainerProfile,
} from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { Club } from "@/types/dto/Club";
import { getToken } from "@/lib/sessions";
import { apiFetch } from "@/lib/api/client";
import { AuthApi } from "./types";

async function authHeader() {
  return { Authorization: `Bearer ${await getToken()}` };
}

// Raw DB shapes (snake_case from backend)
type RawUser = {
  user_id: number;
  club_id?: number | null;
  login_name: string;
  display_name: string;
  image_path?: string | null;
  role?: string | null;
};

type RawGroup = {
  group_id: number;
  name: string;
  times?: string | null;
  trainer_id?: number | null;
};

type RawClub = {
  club_id: number;
  name: string;
  email: string;
  phone?: string | null;
};

function mapClub(raw: RawClub): Club {
  return {
    id: raw.club_id,
    name: raw.name,
    email: raw.email,
    phone: raw.phone ?? undefined,
  };
}

function mapGroup(raw: RawGroup, trainer: TrainerProfile): TrainingGroup {
  return {
    id: raw.group_id,
    name: raw.name,
    times: raw.times ?? "",
    trainer,
    checkList: [],
    members: [],
  };
}

async function buildProfile(raw: RawUser): Promise<ProfileType> {
  const headers = await authHeader();

  const club: Club | undefined = raw.club_id
    ? await apiFetch<RawClub>(`/clubs/${raw.club_id}`, {
        method: "GET",
        headers,
      })
        .then(mapClub)
        .catch(() => undefined)
    : undefined;

  const base = {
    userId: raw.user_id,
    loginName: raw.login_name,
    displayName: raw.display_name,
    imagePath: raw.image_path ?? undefined,
    club,
  };

  if (raw.role === Role.trainer) {
    const trainer: TrainerProfile = { ...base, role: Role.trainer, groups: [] };
    const rawGroups = await apiFetch<RawGroup[]>("/groups", {
      method: "GET",
      headers,
    }).catch(() => []);
    const myGroups = rawGroups.filter((g) => g.trainer_id === raw.user_id);
    trainer.groups = await Promise.all(
      myGroups.map(async (g) => {
        const group = mapGroup(g, trainer);
        const rawMembers = await apiFetch<RawUser[]>(
          `/groups/${g.group_id}/members`,
          { method: "GET", headers },
        ).catch(() => []);
        group.members = rawMembers.map((m) => ({
          userId: m.user_id,
          loginName: m.login_name,
          displayName: m.display_name,
          imagePath: m.image_path ?? undefined,
          club: undefined,
          role: Role.child,
          groups: [],
          trainingData: [],
          competitionData: [],
          trainingGoals: [],
        }));
        return group;
      }),
    );
    return trainer;
  }

  if (raw.role === Role.parent) {
    const rawChildren = await apiFetch<RawUser[]>(
      `/users/${raw.user_id}/children`,
      { method: "GET", headers },
    ).catch(() => []);
    const children = (await Promise.all(
      rawChildren.map(buildProfile),
    )) as ChildProfile[];
    return { ...base, role: Role.parent, children } satisfies ParentProfile;
  }

  // child
  return {
    ...base,
    role: Role.child,
    groups: [],
    trainingData: [],
    competitionData: [],
    trainingGoals: [],
  } satisfies ChildProfile;
}

export const auth: AuthApi = {
  async getProfile(): Promise<ProfileType | undefined> {
    const { user } = await apiFetch<{ user: { userId: number } }>(
      "/auth/profile",
      {
        method: "GET",
        headers: await authHeader(),
      },
    );
    const raw = await apiFetch<RawUser>(`/users/${user.userId}`, {
      method: "GET",
      headers: await authHeader(),
    });
    const profile = await buildProfile(raw);
    const seen = new Set();
    console.log(
      "[DEBUG] getProfile:",
      JSON.stringify(
        profile,
        (_, value) => {
          if (typeof value === "object" && value !== null) {
            if (seen.has(value)) return "[Circular]";
            seen.add(value);
          }
          return value;
        },
        2,
      ),
    );
    return profile;
  },

  async verify(): Promise<boolean> {
    await apiFetch("/auth/verify", {
      method: "GET",
      headers: await authHeader(),
    });
    return true;
  },
};
