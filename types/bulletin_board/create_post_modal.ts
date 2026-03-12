import { Post } from "../dto/Post";

export interface CreatePostModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}
