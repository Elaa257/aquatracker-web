import {Club} from "@/app/types/dto/Club";
import {TrainerProfile} from "@/app/types/dto/UserData";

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