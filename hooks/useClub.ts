"use client"
import { getAllClubs, createClub, getClub, updateClub, joinClub } from "@/lib/clientApi";
import { Club } from "@/types/dto/Club"
import { create } from "zustand";

type ClubAction = {
    getClubs: () => Promise<void>;
    getClub: (id: number) => Promise<void>;
    updateClub: (id: number, data: Omit<Club, "club_id">) => Promise<void>;
    createClub: (data: Omit<Club, "club_id">) => Promise<void>;
    joinClub: (clubId: number) => Promise<void>;
}

type ClubStore = {
    data: Club | null,
    clubList: Club[];
    loading: boolean;
    errors?: string;
} & ClubAction


export const useClub = create<ClubStore>((set, get) => ({
    data: null,
    clubList: [],
    loading: false,
    getClubs: async () => {
        set({ loading: true })
        const data = await getAllClubs();
        set({ clubList: data, loading: false })
    },
    getClub: async (id) => {
        set({ loading: true })
        const data = await getClub(id);
        set({ data: data, loading: false })
    },
    updateClub: async (id, data) => {
        set({ loading: true })
        const res = await updateClub(id, data);
        if (!res) {
            set({ errors: "Failed to update", loading: false })
            return;
        }
        await get().getClub(id)
    },
    createClub: async (data) => {
        set({ loading: true })
        const club = await createClub(data);
        if (!club) {
            set({ errors: "Failed to update", loading: false })
            return;
        }
        await get().getClubs();
    },
    joinClub: async (clubId) => {
        set({ loading: true })
        const club = await joinClub(clubId);
        if (!club) {
            set({ errors: "Failed to join club", loading: false })
            return;
        }
    }
}))