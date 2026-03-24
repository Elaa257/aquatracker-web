import { ChildProfile, TrainerProfile } from "@/types/dto/UserProfile";

export interface CheckListElement {
  id: number;
  checkListElementId: number;
  text: string;
}

export interface CheckList {
  id: number;
  groupId: number;
  name: string;
  elements: CheckListElement[];
}

export interface TrainingGroup {
  id: number;
  trainer?: TrainerProfile;
  name: string;
  times: string;
  checkList: CheckList[];
  members: ChildProfile[];
}
