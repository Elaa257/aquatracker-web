import { ChildProfile, TrainerProfile } from "@/types/dto/UserProfile";

export interface CheckListElement {
  id: number;
  check_list_element_id: number;
  text: string;
}

export interface CheckList {
  check_list_id: number;
  group_id: number;
  name: string;
  elements: CheckListElement[];
}

export interface TrainingGroup {
  group_id: number;
  trainer: string;
  name: string;
  times: string;
  check_list: CheckList[];
  members: ChildProfile[];
}
