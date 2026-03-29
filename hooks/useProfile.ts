"use client";
import { createChild, getProfile } from "@/lib/clientApi";
import { ProfileType } from "@/types/dto/UserProfile";
import { create } from "zustand";

type ProfileAction = {
  setProfile: (profile: ProfileType) => void;
  getProfile: () => Promise<void>;
  createChild: (data: {
    loginName: string;
    displayName: string;
    password: string;
    clubId?: number;
    groupId?: number;
  }) => Promise<void>;
};

type ProfileStore = {
  profile: ProfileType | null;
  loading: boolean;
  errors?: string;
} & ProfileAction;

export const useProfile = create<ProfileStore>((set, get) => ({
  profile: null,
  loading: false,
  getProfile: async () => {
    set({ loading: true });
    const data = await getProfile();
    set({ profile: data, loading: false });
  },
  setProfile: (profile) => set({ profile }),
  createChild: async (data: {
    loginName: string;
    displayName: string;
    password: string;
    clubId?: number;
    groupId?: number;
  }) => {
    set({ loading: true });
    await createChild(data);
    set({ loading: false });
    await get().getProfile();
  },
}));
