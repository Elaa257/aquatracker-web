import { ChildProfile } from "@/types/dto/UserData";
import { Input } from "@/components/Input";
import Dropdown from "@/components/basic/dropdown";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { useState } from "react";

export const ChildProfileCard = ({
  profile,
  onTrainingsGroupSelect,
}: {
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
  profile: ChildProfile;
}) => {
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const handleGroupChange = (index: number) => {
    const group = profile.groups[index];
    setSelectedGroupId(group.id);
    onTrainingsGroupSelect(group);
  };

  const selectedGroup = profile.groups.find((g) => g.id === selectedGroupId);

  return (
    <>
      <Input label="Verein" value={profile.groups[0].club.name} readOnly />

      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-600">Trainingsgruppe</label>
        <Dropdown
          title={selectedGroup?.name || "Trainingsgruppe auswählen"}
          values={profile.groups.map((g) => g.name)}
          onSelect={handleGroupChange}
        />
      </div>

      {selectedGroup && (
        <Input
          label="Trainer"
          value={selectedGroup.trainer.displayName}
          readOnly
        />
      )}
    </>
  );
};
