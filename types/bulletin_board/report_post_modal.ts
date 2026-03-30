import { Post } from "../dto/Post";

export interface ReportPostModalProps {
  post: Post;
  open: boolean;
  setOpen: (value: boolean) => void;
  onReport?: (reason: string) => Promise<void>;
}
