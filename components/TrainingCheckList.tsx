import {TrainingGroup} from "@/types/dto/TrainingGroup";

export const TrainingCheckList  = ({group}: {group: TrainingGroup}) => {
    return (
        <div className="space-y-3">
            <h2 className="text-md font-semibold text-gray-900">
                Nicht vergessen
            </h2>

            <ul className="space-y-2">
                {group.checkList.map((item, index) => (
                    <li
                        key={index}
                        className="flex items-center gap-3 rounded-lg bg-white border border-sky-100 px-3 py-2"
                    >
                        <div className="flex flex-col text-sm">
                              <span>
                                {item}
                              </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}