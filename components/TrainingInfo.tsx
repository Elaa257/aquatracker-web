import { TrainingHours } from "@/components/TrainingHours";
import { TrainingCheckList } from "@/components/TrainingCheckList";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

export const TrainingInfo = ({
  group,
  isTrainer,
  onGroupUpdate,
}: {
  group: TrainingGroup;
  isTrainer?: boolean;
  onGroupUpdate?: (group: TrainingGroup) => void;
}) => {
  return (
    <div className="flex flex-col gap-3">
      <TrainingHours
        group={group}
        isTrainer={isTrainer}
        onGroupUpdate={onGroupUpdate}
      />
      <TrainingCheckList
        group={group}
        isTrainer={isTrainer}
        onGroupUpdate={onGroupUpdate}
      />
    </div>
  );
};
