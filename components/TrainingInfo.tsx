import {TrainingGroup} from "@/types/dto/TrainingGroup";

export const TrainingInfo  = ({group}: {group: TrainingGroup}) => {
    return (
        <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">
                Deine Trainingszeiten
            </h2>

            <p>{group.day}, {group.trainingStart} - {group.trainingEnd}</p>

            <h3 className="text-lg font-semibold text-gray-900">
                Nicht vergessen:
            </h3>

            <ul className="space-y-2">
                {group.checkList.map((item) => (
                    <li
                        key={undefined}
                        className="flex items-start gap-3 rounded-md px-3 py-2"
                    >
                        <div className="flex flex-col">
                              <span>
                                {item}
                              </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}