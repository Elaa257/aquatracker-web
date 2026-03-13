import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { PencilIcon } from "@heroicons/react/16/solid";

export const TrainingCheckList = ({
  group,
  isTrainer,
}: {
  group: TrainingGroup;
  isTrainer: boolean | undefined;
}) => {
  return (
    <div className="space-y-3">
      {group.checkList.map((list, index) => (
        <div className="space-y-3" key={index}>
          <div className="flex items-center justify-between">
            <h2 className="text-md font-semibold text-gray-900">{list.name}</h2>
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

          <ul className="space-y-2">
            {list.elements.map((element, index) => (
              <li
                key={index}
                className="flex items-center gap-2 rounded-lg bg-white border border-sky-100 px-2 py-2 text-sm"
              >
                <div className="flex flex-col">
                  <span>{element.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
