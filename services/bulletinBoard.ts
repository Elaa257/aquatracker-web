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
  title: string;
  text?: string | null;
  date?: string | null;
  polls: PollModel[];
}

interface GroupBoardModel extends BoardModel {
  group_id: number;
  child_id: number | null;
}

function mapPolls(polls: PollModel[]) {
  return polls.map((p) => ({
    title: p.text,
    multiChoice: p.multi_choice,
    options: p.options.map((o) => ({ text: o.text, votes: o.votes })),
  }));
}

function mapBoard(b: BoardModel): Post {
  return {
    id: b.board_id,
    title: b.title,
    content: b.text ?? "",
    createdBy: String(b.creator_id),
    polls: mapPolls(b.polls ?? []),
  };
}

function mapGroupBoard(b: GroupBoardModel): GroupPost {
  return {
    id: b.board_id,
    title: b.title,
    content: b.text ?? "",
    createdBy: String(b.creator_id),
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
  return authApiClient(`/boards/${postId}/reports`, {
    method: "POST",
    body: JSON.stringify({ text: reason }),
  });
}

export async function createPost(
  scope: PostScope,
  data: CreatePostData,
  targetId?: number,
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
    }),
  });

  if (data.poll && board_id) {
    console.debug(board_id);
    console.debug(data);
    const { poll_id } = await authApiClient<{ poll_id: number }>(
      `/boards/${board_id}/polls`,
      {
        method: "POST",
        body: JSON.stringify({
          text: data.poll.title,
          multi_choice: data.poll.multiChoice ?? false,
          date: new Date().toISOString(),
        }),
      },
    );

    for (const option of data.poll.options) {
      await authApiClient(`/boards/${board_id}/polls/${poll_id}/options`, {
        method: "POST",
        body: JSON.stringify({ text: option.text }),
      });
    }
  }

  return {
    id: board_id ?? Date.now(),
    title: data.title,
    content: data.content,
    createdBy: String(payload.userId),
    polls: data.poll ? [data.poll] : [],
  };
}
