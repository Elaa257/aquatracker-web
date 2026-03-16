import { Poll } from "./Poll";

export interface Post {
  title: string;
  content: string;
  createdBy: string; // TODO: This should be changed out with a User type
  poll: Poll;
}
