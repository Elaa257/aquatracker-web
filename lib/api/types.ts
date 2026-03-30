import type { Poll } from "@/types/dto/Poll";

export enum PostScope {
  Verband = "verband",
  Verein = "verein",
  Gruppe = "gruppe",
}

export interface CreatePostData {
  title: string;
  content: string;
  polls?: Poll[];
}
