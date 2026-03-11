import { ReactNode } from "react";

export interface PostProps {
  title: string;
  children: ReactNode;
  profilePicture: ReactNode;
  userName?: string;
  onReport: () => void;
}
