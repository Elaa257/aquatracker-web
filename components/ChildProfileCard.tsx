import Dropdown from "@/components/basic/dropdown";
import { useState } from "react";
import { TextInputType } from "@/types/basic_components/text_input";
import TextInput from "@/components/basic/text_input";
import { ChildProfileCardProps } from "@/types/components/card_props";

export const ChildProfileCard = ({
  profile,
  onTrainingsGroupSelect,
}: ChildProfileCardProps) => {
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const handleGroupChange = (index: number) => {
    const group = profile.groups[index];
    setSelectedGroupId(group.group_id);
    onTrainingsGroupSelect(group);
  };

  const selectedGroup = profile.groups.find(
    (g) => g.group_id === selectedGroupId,
  );

  console.log(profile.club?.name);

  return (
    <>
      <TextInput
        type={TextInputType.TEXT}
        title="Verein"
        value={profile.club?.name ?? ""}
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
          title="Trainerin oder Trainer"
          value={selectedGroup.trainer?.display_name}
          readOnly
          disabled
        />
      )}
    </>
  );
};
