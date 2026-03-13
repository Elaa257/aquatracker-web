import { ChildProfile } from "@/types/dto/UserProfile";
import Dropdown from "@/components/basic/dropdown";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { useState } from "react";
import { TextInputType } from "@/types/basic_components/text_input";
import TextInput from "@/components/basic/text_input";

interface ChildProfileCardProps {
  profile: ChildProfile;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export const ChildProfileCard = ({
  profile,
  onTrainingsGroupSelect,
}: ChildProfileCardProps) => {
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const handleGroupChange = (index: number) => {
    const group = profile.groups[index];
    setSelectedGroupId(group.id);
    onTrainingsGroupSelect(group);
  };

  const selectedGroup = profile.groups.find((g) => g.id === selectedGroupId);

  return (
    <>
      <TextInput
        type={TextInputType.TEXT}
        title="Verein"
        value={profile.groups[0].club.name}
        readOnly
        disabled
      />

      <div className="flex flex-col space-y-3">
        <label className="text-sm">Trainingsgruppe</label>
        <Dropdown
          title={selectedGroup?.name || "Trainingsgruppe auswählen"}
          values={profile.groups.map((g) => g.name)}
          onSelect={handleGroupChange}
        />
      </div>

      {selectedGroup && (
        <TextInput
          type={TextInputType.TEXT}
          title="Trainer"
          value={selectedGroup.trainer.displayName}
          readOnly
          disabled
        />
      )}
    </>
  );
};
