import { ChildProfile, ParentProfile } from "@/types/dto/UserData";
import Dropdown from "@/components/basic/dropdown";
import { useState } from "react";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { TextInputType } from "@/types/basic_components/text_input";
import TextInput from "@/components/basic/text_input";

interface ParentProfileCardProps {
  profile: ParentProfile;
  onChildSelect?: (child: ChildProfile) => void;
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
}

export const ParentProfileCard = ({
  profile,
  onTrainingsGroupSelect,
  onChildSelect,
}: ParentProfileCardProps) => {
  const options = profile.children
    ? profile.children.map((child) => `${child.displayName}`)
    : ["Keine Optionen verfügbar"];

  const [selectedChildId, setSelectedChildId] = useState<number>(
    profile.children ? profile.children[0].userId : 0,
  );

  const selectedChild = profile.children?.find(
    (child) => child.userId === selectedChildId,
  );

  const handleChildChange = (index: number) => {
    const child = profile.children ? profile.children[index] : null;
    if (child) {
      setSelectedChildId(child.userId);
      if (onChildSelect) onChildSelect(child);
    }
  };

  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const handleGroupChange = (index: number) => {
    if (!selectedChild || !selectedChild.groups) return;
    const group = selectedChild.groups[index];
    setSelectedGroupId(group.id);
    onTrainingsGroupSelect(group);
  };

  const selectedGroup = selectedChild?.groups.find(
    (g) => g.id === selectedGroupId,
  );

  return (
    <div>
      <div className="flex flex-col space-y-3">
        <label className="text-sm">Kind auswählen</label>
        <Dropdown
          title={
            selectedChild ? `${selectedChild.displayName}` : "Kind auswählen"
          }
          values={options}
          onSelect={handleChildChange}
        />
      </div>

      {selectedChild && (
        <div className="flex flex-col space-y-3 mt-3">
          <TextInput
            type={TextInputType.TEXT}
            title="Verein"
            value={selectedChild.groups[0].club.name}
            readOnly
            disabled
          />
          {selectedChild.groups && selectedChild.groups.length > 0 && (
            <div className="flex flex-col space-y-3">
              <label className="text-sm">Trainingsgruppe</label>
              <Dropdown
                title={selectedGroup?.name || "Trainingsgruppe auswählen"}
                values={selectedChild.groups.map((g) => g.name)}
                onSelect={handleGroupChange}
              />
            </div>
          )}
          {selectedGroup && (
            <TextInput
              type={TextInputType.TEXT}
              title="Trainer"
              value={selectedGroup.trainer.displayName}
              readOnly
              disabled
            />
          )}
        </div>
      )}
    </div>
  );
};
