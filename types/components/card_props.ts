import { ReactNode } from "react";
import { TabWithContent } from "@/types/basic_components/tab_bar";
import { ColorVariant } from "@/types/theme/color_variants";
import {
  ChildProfile,
  ParentProfile,
  ProfileType,
  TrainerProfile,
} from "@/types/dto/UserProfile";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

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
  selectedChildId: number | null;
  onChildSelect?: (child: ChildProfile) => void;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export interface ChildProfileCardProps {
  profile: ChildProfile;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export interface ParentProfileCardProps {
  profile: ParentProfile;
  selectedChildId: number | null;
  onChildSelect?: (child: ChildProfile) => void;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export interface TrainerProfileCardProps {
  profile: TrainerProfile;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}
