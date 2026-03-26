import { Poll } from "../dto/Poll";

export interface CreatePostModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  onSubmitPost?: (title: string, content: string, poll?: Poll) => void;
  destination?: string;
}
