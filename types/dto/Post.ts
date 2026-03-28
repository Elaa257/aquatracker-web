import { Poll } from "./Poll";

export interface Post {
  id: number;
  title: string;
  content: string;
  createdBy: string; // TODO: This should be changed out with a User type
  creatorId: number;
  date?: string | null;
  polls?: Poll[];
  reports?: { report_id: number; text: string | null }[];
}

export interface GroupPost extends Post {
  groupId: number;
  childId: number | null;
}
