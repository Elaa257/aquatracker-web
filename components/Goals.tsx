import {TrainingGoal} from "@/types/dto/TrainingGoal";
import {ColorVariant} from "@/types/theme/color_variants";
import Checkbox from "@/components/basic/checkbox";
import Image from "next/image";
import {formatGenitive} from "@/app/util/formatGenitive";

interface GoalsProps {
    goals: TrainingGoal[];
    childName?: string;
}

export const Goals  = ({goals, childName}: GoalsProps) => {
    const completed = goals.filter(goal => goal.done).length;
    const progress = completed / goals.length;
    const moreThanHalf = progress >= 0.5
    const mascot = moreThanHalf ? "/mascot-happy.svg" : "/mascot-sad.svg";

    return (
        <div className="grid grid-cols-[2fr_1fr] gap-6">

            {/* Ziele */}
            <div className="space-y-3">

                { childName ? (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            {formatGenitive(childName)} Trainingsziele
                        </h2>

                        {moreThanHalf ? (
                            <p>Gut gemacht! {childName} hat schon tolle Fortschritte gemacht.</p>
                        ) : (
                            <p>Es gibt noch Ziele zu erreichen. Dranbleiben lohnt sich!</p>
                        )}
                    </div>
                    ) : (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Deine Trainingsziele
                        </h2>

                        {moreThanHalf ? (
                            <p>Gut gemacht! Finito ist stolz auf deine Fortschritte!</p>
                            ) : (
                            <p>Erreiche deine Ziele, um Finito lächeln zu sehen!</p>
                        )}
                    </div>
                    )
                }

                <ul className="space-y-2">
                    {goals.map((goal) => (
                        <li
                            key={goal.id}
                            className="flex items-start gap-3 rounded-lg px-3 py-2 bg-white border border-gray-100"
                        >
                            <Checkbox
                                checked={goal.done}
                                disabled
                                onChange={() => {}}
                                colorVariant={ColorVariant.DEFAULT}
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

            {/* Maskottchen */}
            <div className="flex justify-center items-center ">
                <div className="flex items-center justify-center shadow-inner">
                    <Image
                        src={mascot}
                        alt="Maskottchen"
                        width={160}
                        height={160}
                    />
                </div>
            </div>

        </div>
    );

    /*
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
    )*/
}