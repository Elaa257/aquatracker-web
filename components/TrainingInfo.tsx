import { TrainingHours } from "@/components/TrainingHours";
import { TrainingCheckList } from "@/components/TrainingCheckList";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

export const TrainingInfo = ({
  group,
  isTrainer,
}: {
  group: TrainingGroup;
  isTrainer: boolean | undefined;
}) => {
  return (
    <div className="flex flex-col gap-3">
      <TrainingHours group={group} isTrainer={isTrainer} />
      <TrainingCheckList group={group} isTrainer={isTrainer} />
    </div>
  );
};
