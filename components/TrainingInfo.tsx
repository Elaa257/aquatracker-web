import {TrainingHours} from "@/components/TrainingHours";
import {TrainingCheckList} from "@/components/TrainingCheckList";
import {TrainingGroup} from "@/types/dto/TrainingGroup";

export const TrainingInfo = ({ group }: { group: TrainingGroup })=> {
    return (
        <div className="flex flex-col gap-3">
            <TrainingHours group={group} />
            <TrainingCheckList group={group} />
        </div>
    );
}