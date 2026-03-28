"use client"
import { createGroup, getGroup, getGroups, getProfile, updateGroup } from "@/lib/clientApi";
import { Club } from "@/types/dto/Club"
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { ProfileType } from "@/types/dto/UserProfile";
import { create } from "zustand";

type ProfileAction = {
    setProfile: (profile: ProfileType) => void;
    getProfile: () => Promise<void>;
}

type ProfileStore = {
    profile: ProfileType | null;
    loading: boolean;
    errors?: string;
} & ProfileAction


export const useProfile = create<ProfileStore>((set, get) => ({
    profile: null,
    loading: false,
    getProfile: async () => {
        set({ loading: true })
        const data = await getProfile();
        set({ profile: data, loading: false })
    },
    setProfile: (profile) => set({ profile }),
}))