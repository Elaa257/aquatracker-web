import { authApiClient } from "@/lib/api/client";
import { getToken } from "@/lib/sessions";
import type { PostScope, CreatePostData } from "@/lib/api/types";
import type { Post, GroupPost } from "@/types/dto/Post";

interface PollOptionModel {
  option_id: number;
  text: string;
  votes: string[];
}

interface PollModel {
  poll_id: number;
  text: string;
  multi_choice: boolean;
  options: PollOptionModel[];
}

interface BoardModel {
  board_id: number;
  creator_id: number;
  creator_name?: string | null;
  title: string;
  text?: string | null;
  date?: string | null;
  polls: PollModel[];
  reports?: { report_id: number; text: string | null }[];
}

interface GroupBoardModel extends BoardModel {
  group_id: number;
  child_id: number | null;
}

function mapPolls(polls: PollModel[]) {
  return polls.map((p) => ({
    id: p.poll_id,
    title: p.text,
    multiChoice: p.multi_choice,
    options: p.options.map((o) => ({
      id: o.option_id,
      text: o.text,
      votes: o.votes,
    })),
  }));
}

function mapBoard(b: BoardModel): Post {
  return {
    id: b.board_id,
    title: b.title,
    content: b.text ?? "",
    createdBy: b.creator_name ?? String(b.creator_id),
    creatorId: b.creator_id,
    date: b.date ?? null,
    polls: mapPolls(b.polls ?? []),
    reports: b.reports,
  };
}

function mapGroupBoard(b: GroupBoardModel): GroupPost {
  return {
    id: b.board_id,
    title: b.title,
    content: b.text ?? "",
    createdBy: b.creator_name ?? String(b.creator_id),
    creatorId: b.creator_id,
    date: b.date ?? null,
    groupId: b.group_id,
    childId: b.child_id,
    polls: mapPolls(b.polls ?? []),
  };
}

export async function getFederationPosts(): Promise<Post[]> {
  const boards: BoardModel[] = await authApiClient("/boards/federation", {
    method: "GET",
  });
  return boards.map(mapBoard);
}

export async function getClubPosts(): Promise<Post[]> {
  const boards: BoardModel[] = await authApiClient("/boards/club", {
    method: "GET",
  });
  return boards.map(mapBoard);
}

export async function getGroupPosts(): Promise<GroupPost[]> {
  const boards: GroupBoardModel[] = await authApiClient("/boards/groups", {
    method: "GET",
  });
  return boards.map(mapGroupBoard);
}

export async function getPostById(boardId: number): Promise<Post> {
  const board: BoardModel = await authApiClient(`/boards/${boardId}`, {
    method: "GET",
  });
  return mapBoard(board);
}

export async function getReportedPosts(): Promise<Post[]> {
  const boards: BoardModel[] = await authApiClient(`/boards/reported`, {
    method: "GET",
  });
  return boards.map(mapBoard);
}

export async function reportPost(
  postId: number,
  reason: string,
): Promise<void> {
  const token = await getToken();
  const payload = JSON.parse(
    Buffer.from(token.split(".")[1], "base64").toString(),
  );
  return authApiClient(`/boards/${postId}/reports`, {
    method: "POST",
    body: JSON.stringify({ user_id: payload.userId, text: reason }),
  });
}

export async function createPost(
  scope: PostScope,
  data: CreatePostData,
  targetId?: number,
  displayName?: string,
): Promise<Post> {
  const token = await getToken();
  const payload = JSON.parse(
    Buffer.from(token.split(".")[1], "base64").toString(),
  );

  let endpoint: string;
  if (scope === "verband") endpoint = "/boards/federation";
  else if (scope === "verein") endpoint = `/boards/clubs/${targetId}`;
  else endpoint = `/boards/groups/${targetId}`;

  const { board_id } = await authApiClient<{ board_id: number }>(endpoint, {
    method: "POST",
    body: JSON.stringify({
      creator_id: payload.userId,
      title: data.title,
      text: data.content,
      polls: (data.polls ?? []).map((p) => ({
        text: p.title,
        multi_choice: p.multiChoice ?? false,
        options: p.options.map((o) => ({ text: o.text })),
      })),
    }),
  });

  return {
    id: board_id ?? Date.now(),
    title: data.title,
    content: data.content,
    createdBy: displayName ?? String(payload.userId),
    creatorId: payload.userId,
    polls: data.polls ?? [],
  };
}

export async function updatePost(
  postId: number,
  data: { title: string; text: string },
): Promise<void> {
  return authApiClient(`/boards/${postId}`, {
    method: "PUT",
    body: JSON.stringify({ title: data.title, text: data.text }),
  });
}

export async function deletePost(postId: number): Promise<void> {
  return authApiClient(`/boards/${postId}`, { method: "DELETE" });
}

export async function voteForOption(
  boardId: number,
  pollId: number,
  optionId: number,
): Promise<void> {
  const token = await getToken();
  const payload = JSON.parse(
    Buffer.from(token.split(".")[1], "base64").toString(),
  );
  return authApiClient(
    `/boards/${boardId}/polls/${pollId}/options/${optionId}/vote`,
    {
      method: "POST",
      body: JSON.stringify({ userId: payload.userId }),
    },
  );
}

export async function removeVote(
  boardId: number,
  pollId: number,
  optionId: number,
): Promise<void> {
  const token = await getToken();
  const payload = JSON.parse(
    Buffer.from(token.split(".")[1], "base64").toString(),
  );
  return authApiClient(
    `/boards/${boardId}/polls/${pollId}/options/${optionId}/vote`,
    {
      method: "DELETE",
      body: JSON.stringify({ userId: payload.userId }),
    },
  );
}
