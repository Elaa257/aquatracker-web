import { ChildProfile, ParentProfile } from "@/types/dto/UserData";
import { Input } from "@/components/Input";
import Dropdown from "@/components/basic/dropdown";
import { useState } from "react";
import { TrainingGroup } from "@/types/dto/TrainingGroup";

export const ParentProfileCard = ({
  profile,
  onTrainingsGroupSelect,
  onChildSelect,
}: {
  onTrainingsGroupSelect: (group: TrainingGroup) => void;
  profile: ParentProfile;
  onChildSelect?: (child: ChildProfile) => void;
}) => {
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
      <label className="block text-sm text-gray-600 mb-1">Kind auswählen</label>
      <Dropdown
        title={
          selectedChild ? `${selectedChild.displayName}` : "Kind auswählen"
        }
        values={options}
        onSelect={handleChildChange}
      />
      {selectedChild && (
        <div>
          <Input
            label="Verein"
            value={selectedChild.groups[0].club.name}
            readOnly
          />
          {selectedChild.groups && selectedChild.groups.length > 0 && (
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">Trainingsgruppe</label>
              <Dropdown
                title={selectedGroup?.name || "Trainingsgruppe auswählen"}
                values={selectedChild.groups.map((g) => g.name)}
                onSelect={handleGroupChange}
              />
            </div>
          )}
          {selectedGroup && (
            <Input
              label="Trainer"
              value={selectedGroup.trainer.displayName}
              readOnly
            />
          )}
        </div>
      )}
    </div>
  );
};
