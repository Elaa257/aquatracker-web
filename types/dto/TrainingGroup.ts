import { UserProfileResponse } from "@/types/dto/UserProfile";

export interface CheckListElement {
  check_list_id: number;
  check_list_element_id: number;
  text: string;
}

export interface CheckList {
  check_list_id: number;
  group_id: number;
  name: string;
  elements: CheckListElement[];
}

export interface GroupTime {
  group_time_id: number;
  group_id: number;
  weekday: string;
  start_time: string;
  end_time: string;
  location: string;
}

export interface TrainingGroup {
  group_id: number;
  trainer: Omit<
    UserProfileResponse,
    "userId" | "image_path" | "club" | "role"
  > & { user_id: number };
  name: string;
  times: string;
  group_times?: GroupTime[];
  check_list: CheckList[];
  members: GroupMembers[];
}

export interface GroupMembers {
  user_id: number;
  display_name: string;
  image_path?: string;
}

export interface GroupMembersResponse {
  userId: number;
  display_name: string;
  image_path?: string;
}
