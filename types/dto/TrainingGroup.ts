import {Club} from "@/types/dto/Club";
import {TrainerProfile} from "@/types/dto/UserData";

export interface TrainingGroup {
    id: number;
    trainer: TrainerProfile;
    name: string;
    club: Club;
    day: string;
    trainingStart: string;
    trainingEnd: string;
    checkList: string[];
}