import { ReactNode } from "react";

export interface PostProps {
  title: string;
  date?: string | null;
  children: ReactNode;
  profilePicture: ReactNode;
  userName?: string;
  showActionButtons?: boolean;
  onReport?: () => void;
  showDelete?: boolean;
  onDelete?: () => void;
  showEdit?: boolean;
  onEdit?: () => void;
}
