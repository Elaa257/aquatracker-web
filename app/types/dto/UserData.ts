import {TrainingGroup} from "@/app/types/dto/TrainingGroup";
import {PerformanceData} from "@/app/types/dto/PerformanceData";
import {TrainingGoal} from "@/app/types/dto/TrainingGoal";

export interface UserData {
    userId: number;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    profileImg: string;
    role: "trainer" | "child" | "parent";
}

export type Profile =
    | TrainerProfile
    | ChildProfile
    | ParentProfile;

export interface TrainerProfile extends UserData {
    trainerId: number;
    clubId: number;
    role: "trainer";
}

export interface ChildProfile extends UserData {
    childId: number;
    role: "child";
    trainer: TrainerProfile;
    clubId: number;
    group: TrainingGroup;
    trainingData: PerformanceData[];
    competitionData: PerformanceData[];
    trainingGoals: TrainingGoal[];
}

export interface ParentProfile extends UserData {
    parentId: number;
    role: "parent";
    children: ChildProfile[];
}