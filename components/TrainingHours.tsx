import { TrainingGroup } from "@/types/dto/TrainingGroup";

export const TrainingHours = ({ group }: { group: TrainingGroup }) => {
  return (
    <div className="space-y-3">
      <h2 className="text-md font-semibold text-gray-900">Trainingszeiten</h2>

      <p
        className="
rounded-lg
bg-sky-50
px-3
py-2
text-sky-800
text-sm
sm:text-base
"
      >
        {group.weekDay}, {group.trainingStart} Uhr – {group.trainingEnd} Uhr
      </p>
    </div>
  );
};
