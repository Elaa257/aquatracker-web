import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";

export const TrainingHours = ({
  group,
  isTrainer,
}: {
  group: TrainingGroup;
  isTrainer: boolean | undefined;
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-md font-semibold text-gray-900">Trainingszeiten</h2>
        {isTrainer && (
          <button
            onClick={() => {} /*TODO*/}
            className="p-2 rounded hover:bg-gray-200"
            title="Bearbeiten"
          >
            <PencilIcon className="h-5 w-5 text-gray-600" />
          </button>
        )}
      </div>

      <p className="rounded-lg bg-sky-50 px-3 py-2 text-sky-800 text-sm sm:text-base">
        {group.weekDay}, {group.trainingStart} Uhr – {group.trainingEnd} Uhr
      </p>
    </div>
  );
};
