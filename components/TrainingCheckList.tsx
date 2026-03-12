import { TrainingGroup } from "@/types/dto/TrainingGroup";

export const TrainingCheckList = ({ group }: { group: TrainingGroup }) => {
  return (
    <div className="space-y-3">
      <h2 className="text-md font-semibold text-gray-900">Nicht vergessen</h2>

      <ul className="space-y-2">
        {group.checkList.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-2 rounded-lg bg-white border border-sky-100 px-2 py-2 text-sm"
          >
            <div className="flex flex-col">
              <span>{item}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
