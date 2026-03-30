"use client";
import { createPerformance, getGroupPerformances } from "@/lib/clientApi";
import { PerformanceWithMember } from "@/types/dto/PerformanceData";
import { create } from "zustand";

type PerformanceAction = {
  getPerformances: (groupId: number, childId?: number) => Promise<void>;
  createPerformances: (data: {
    groupId: number;
    childId: number;
    swimStyle: string;
    distanceM: number;
    type: "training" | "competition";
    date: string;
    timeMS: number;
    feedback?: string;
  }) => Promise<void>;
};

type PerformanceStore = {
  performances: PerformanceWithMember[];
  loading: boolean;
  errors?: string;
} & PerformanceAction;

export const usePerformances = create<PerformanceStore>((set, get) => ({
  performances: [],
  loading: false,
  getPerformances: async (groupId: number, childId?: number) => {
    set({ loading: true });
    const data = await getGroupPerformances(groupId, childId);
    set({ performances: data.performances, loading: false });
  },
  createPerformances: async (data) => {
    set({ loading: true });
    await createPerformance(data);
    set({ loading: false });
    await get().getPerformances(data.groupId, data.childId);
  },
}));
