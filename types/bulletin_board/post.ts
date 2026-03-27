import { ReactNode } from "react";

export interface PostProps {
  title: string;
  children: ReactNode;
  profilePicture: ReactNode;
  userName?: string;
  showActionButtons?: boolean;
  onReport?: () => void;
  showDelete?: boolean;
  onDelete?: () => void;
}
