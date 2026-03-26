import { Poll } from "../dto/Poll";

export interface CreatePostModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  onSubmitPost?: (title: string, content: string, polls?: Poll[]) => void;
  destination?: string;
}
