"use client";

import { TrainingGroup } from "@/types/dto/TrainingGroup";

export const TrainingHours = ({
  group,
}: {
  group: TrainingGroup;
  isTrainer?: boolean;
  onGroupUpdate?: (group: TrainingGroup) => void;
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-md font-semibold text-on-surface">
          Trainingsinfos
        </h2>
      </div>

      {group.group_times === undefined ? null : group.group_times.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {group.group_times.map((t) => (
            <li
              key={t.group_time_id}
              className="rounded-lg bg-info text-on-info px-3 py-2 text-sm sm:text-base"
            >
              {t.weekday}, {t.start_time.slice(0, 5)} – {t.end_time.slice(0, 5)}
              {t.location ? ` · ${t.location}` : ""}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg bg-info text-on-info px-3 py-2 text-sm sm:text-base">
          Keine Trainingszeiten
        </p>
      )}
    </div>
  );
};
