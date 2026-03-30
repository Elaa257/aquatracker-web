"use server";

import {
  getFederationPosts,
  getClubPosts,
  getGroupPosts,
  getPostById as getBulletinBoardPostById,
  getReportedPosts as getReportedBulletinBoardPosts,
  reportPost as reportBulletinBoardPost,
  createPost as createBulletinBoardPost,
  updatePost as updateBulletinBoardPost,
  deletePost as deleteBulletinBoardPost,
  voteForOption as voteForBulletinBoardOption,
  removeVote as removeBulletinBoardVote,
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
  displayName?: string,
) {
  return createBulletinBoardPost(scope, data, targetId, displayName);
}

export async function getProfile() {
  return getUserProfile();
}

export async function voteForOption(
  boardId: number,
  pollId: number,
  optionId: number,
) {
  return voteForBulletinBoardOption(boardId, pollId, optionId);
}

export async function getPostById(boardId: number) {
  return getBulletinBoardPostById(boardId);
}

export async function updatePost(
  postId: number,
  data: { title: string; text: string },
) {
  return updateBulletinBoardPost(postId, data);
}

export async function deletePost(postId: number) {
  return deleteBulletinBoardPost(postId);
}

export async function removeVote(
  boardId: number,
  pollId: number,
  optionId: number,
) {
  return removeBulletinBoardVote(boardId, pollId, optionId);
}
