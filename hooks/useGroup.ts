"use client";
import {
  createGroup,
  getGroup,
  getGroups,
  joinGroup,
  updateGroup,
} from "@/lib/clientApi";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { create } from "zustand";
import { useProfile } from "./useProfile";

type TrainingGroupAction = {
  getGroups: () => Promise<void>;
  getGroup: (id: number) => Promise<void>;
  updateGroup: (
    id: number,
    data: { name: string; trainer_id: number; times?: string },
  ) => Promise<void>;
  createGroup: (data: {
    name: string;
    times: string;
    trainer_id: number;
  }) => Promise<void>;
  joinGroup: (groupId: number, userId: number) => Promise<void>;
};

type TrainingGroupStore = {
  data: TrainingGroup | null;
  groups: TrainingGroup[];
  loading: boolean;
  errors?: string;
} & TrainingGroupAction;

export const useGroup = create<TrainingGroupStore>((set, get) => ({
  data: null,
  groups: [],
  loading: false,
  getGroups: async () => {
    set({ loading: true });
    const data = await getGroups();
    set({ groups: data, loading: false });
  },
  getGroup: async (id) => {
    set({ loading: true });
    const data = await getGroup(id);
    set({ data: data, loading: false });
  },
  updateGroup: async (id, data) => {
    set({ loading: true });
    await updateGroup(id, data);
    await get().getGroup(id);
  },
  createGroup: async (data) => {
    set({ loading: true });
    await createGroup(data);
    await get().getGroups();
    useProfile.getState().getProfile();
  },
  joinGroup: async (groupId, userId) => {
    set({ loading: true });
    await joinGroup(groupId, userId);
    await useProfile.getState().getProfile();
    set({ loading: false });
  },
}));
