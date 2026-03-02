import {TrainingGoal} from "@/types/dto/TrainingGoal";
import {ColorVariant} from "@/types/theme/color_variants";
import Checkbox from "@/components/basic/checkbox";

export const Goals  = ({goals}: {goals: TrainingGoal[]}) => {
    if (goals.length === 0) {
        return (
            <p className="text-sm text-gray-500">
                Noch keine Trainingsziele vorhanden. Bitte deinen Trainer, Ziele für dich zu erstellen.
            </p>
        );
    }

    return (
        <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">
                Deine Trainingsziele
            </h2>

            <ul className="space-y-2">
                {goals.map((goal) => (
                    <li
                        key={goal.id}
                        className="flex items-start gap-3 rounded-md px-3 py-2"
                    >
                        <Checkbox
                            checked={goal.done}
                            disabled={true}
                            onChange={() => {}}
                            colorVariant= {ColorVariant.DEFAULT}
                        />

                        <div className="flex flex-col">
              <span
                  className={`text-sm ${
                      goal.done
                          ? "line-through text-gray-400"
                          : "text-gray-800"
                  }`}
              >
                {goal.text}
              </span>

                            <span className="text-xs text-gray-500">
                Ziel bis: {goal.endDate}
              </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}