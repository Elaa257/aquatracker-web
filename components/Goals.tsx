import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { ColorVariant } from "@/types/theme/color_variants";
import Checkbox from "@/components/basic/checkbox";
import Image from "next/image";
import { formatGenitive } from "@/app/util/formatGenitive";

export const Goals = ({
  goals,
  childName,
}: {
  goals: TrainingGoal[];
  childName?: string;
}) => {
  const completed = goals.filter((goal) => goal.status).length;
  const progress = completed / goals.length;
  const moreThanHalf = progress >= 0.5;
  const mascot = moreThanHalf ? "/mascot-happy.svg" : "/mascot-sad.svg";

  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6">
      {/* Ziele */}
      <div className="space-y-3  order-2 md:order-1">
        {childName ? (
          <div className="text-center md:text-start">
            <h2 className="text-base md:text-lg font-semibold text-gray-900">
              {formatGenitive(childName)} Trainingsziele
            </h2>

            {moreThanHalf ? (
              <p className="text-sm md:text-base">
                Gut gemacht! {childName} hat schon tolle Fortschritte gemacht.
              </p>
            ) : (
              <p className="text-sm md:text-base">
                Es gibt noch Ziele zu erreichen. Dranbleiben lohnt sich!
              </p>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-base md:text-lg font-semibold text-gray-900">
              Deine Trainingsziele
            </h2>

            {moreThanHalf ? (
              <p className="text-sm md:text-base">
                Gut gemacht! Finito ist stolz auf deine Fortschritte!
              </p>
            ) : (
              <p className="text-sm md:text-base">
                Erreiche deine Ziele, um Finito lächeln zu sehen!
              </p>
            )}
          </div>
        )}

        <ul className="space-y-2">
          {goals.map((goal) => (
            <li
              key={goal.id}
              className="flex items-center gap-3 rounded-lg bg-white border border-sky-100 px-3 py-2 text-sm"
            >
              <div className="flex-shrink-0">
                <Checkbox
                  checked={goal.status}
                  disabled
                  onChange={() => {}}
                  colorVariant={ColorVariant.DEFAULT}
                />
              </div>

              <div className="flex flex-col">
                <span
                  className={`text-sm ${
                    goal.status ? "line-through text-gray-400" : "text-gray-800"
                  }`}
                >
                  {goal.description}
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
      <div className="flex justify-center items-center order-1 md:order-2">
        <Image
          src={mascot}
          alt="Maskottchen"
          width={160}
          height={160}
          className="w-15 h-15 md:w-40 md:h-40"
        />
      </div>
    </div>
  );
};
