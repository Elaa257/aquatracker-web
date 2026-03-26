"use server";

import {
  getFederationPosts,
  getClubPosts,
  getGroupPosts,
  getReportedPosts as getReportedBulletinBoardPosts,
  reportPost as reportBulletinBoardPost,
  createPost as createBulletinBoardPost,
} from "@/services/bulletinBoard";
import { getProfile as getUserProfile } from "@/services/auth";
import type { PostScope, CreatePostData } from "@/lib/api/types";

export async function loadAllPosts() {
  const [verband, verein, gruppe] = await Promise.all([
    getFederationPosts(),
    getClubPosts(),
    getGroupPosts(),
  ]);
  return { verband, verein, gruppe };
}

export async function getReportedPosts() {
  return getReportedBulletinBoardPosts();
}

export async function reportPost(postId: number, reason: string) {
  return reportBulletinBoardPost(postId, reason);
}

export async function createPost(
  scope: PostScope,
  data: CreatePostData,
  targetId?: number,
) {
  return createBulletinBoardPost(scope, data, targetId);
}

export async function getProfile() {
  return getUserProfile();
}
