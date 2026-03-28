import { ReactNode } from "react";
import { TabWithContent } from "@/types/basic_components/tab_bar";
import { ColorVariant } from "@/types/theme/color_variants";
import {
  ChildProfile,
  ParentProfile,
  ProfileType,
  TrainerProfile,
} from "@/types/dto/UserProfile";
import { GroupMembers, TrainingGroup } from "@/types/dto/TrainingGroup";

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export interface CardWithTabsProps {
  tabs: TabWithContent[];
  defaultTab?: number;
  colorVariant?: ColorVariant;
  className?: string;
}

export interface ProfileCardProps {
  profile: ProfileType;
  selectedChild: ChildProfile | null;
  selectedGroup: TrainingGroup | null;
  onTrainingsGroupSelect: (group: TrainingGroup | null) => void;
  onChildSelect?: TrainerChildSelectFunc | ParentChildSelectFunc;
  onAddChild?: () => void;
}

export interface ChildProfileCardProps {
  profile: ChildProfile;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export interface ParentProfileCardProps extends ProfileCardProps {
  profile: ParentProfile;
  onAddChild?: () => void;
  onChildSelect?: (child: ChildProfile | null) => void;
}

export interface TrainerProfileCardProps extends ProfileCardProps {
  profile: TrainerProfile;
  onChildSelect?: (child: GroupMembers | null) => void;
}

type TrainerChildSelectFunc = (child: GroupMembers | null) => void;
type ParentChildSelectFunc = (child: ChildProfile | null) => void;
