import Dropdown from "@/components/basic/dropdown";
import { useState } from "react";
import {
  TrainerProfileCardProps,
} from "@/types/components/card_props";

export const TrainerProfileCard = ({
  profile,
  onTrainingsGroupSelect,
}: TrainerProfileCardProps) => {
  const options = profile.groups
    ? profile.groups.map((group) => `${group.name}`)
    : ["Keine Optionen verfügbar"];

  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);

  const [selectedGroup, setSelectedGroup] = useState(profile.groups[0]);
  const handleGroupChange = (index: number) => {
    const group = profile.groups[index];
    setSelectedGroup(group);
    setSelectedGroupId(group.id);
    onTrainingsGroupSelect(group);
  };

  return (
    <div>
      <div className="flex flex-col space-y-3">
        <label className="text-sm">Trainingsgruppe auswählen</label>
        <Dropdown
          title={
            selectedGroup
              ? `${selectedGroup.name}`
              : "Trainingsgruppe auswählen"
          }
          values={options}
          onSelect={handleGroupChange}
        />
      </div>
    </div>
  );
};
