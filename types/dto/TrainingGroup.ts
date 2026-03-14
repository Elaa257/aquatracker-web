import { Club } from "@/types/dto/Club";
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
  trainer: TrainerProfile;
  name: string;
  club: Club;
  weekDay: string;
  trainingStart: string;
  trainingEnd: string;
  checkList: CheckList[];
  members: ChildProfile[];
}
