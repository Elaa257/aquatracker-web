import Dropdown from "@/components/basic/dropdown";
import { TrainerProfileCardProps } from "@/types/components/card_props";

export const TrainerProfileCard = ({
  profile,
  onTrainingsGroupSelect,
  selectedChild,
  onChildSelect,
  selectedGroup,
}: TrainerProfileCardProps) => {
  const groupOptions = profile.groups
    ? profile.groups.map((group) => `${group.name}`)
    : ["Keine Optionen verfügbar"];

  const memberOptions = selectedGroup?.members
    ? [
        "-- Gruppenmitglied auswählen --",
        ...selectedGroup.members.map((child) => child.display_name),
      ]
    : ["Keine Optionen verfügbar"];

  const handleGroupChange = (index: number) => {
    const group = profile.groups[index];
    if (selectedChild && onChildSelect) {
      onChildSelect(null);
    }
    onTrainingsGroupSelect(group);
  };

  const handleChildChange = (index: number) => {
    if (index === 0) {
      if (onChildSelect) onChildSelect(null);
      return;
    }
    const child = selectedGroup?.members
      ? selectedGroup?.members[index - 1]
      : null;
    if (child && onChildSelect) onChildSelect(child);
  };

  return (
    <div>
      <div className="flex flex-col space-y-3">
        <label className="text-sm">Trainingsgruppe auswählen</label>
        <Dropdown
          title={
            selectedGroup
              ? `${selectedGroup.name}`
              : "-- Trainingsgruppe auswählen --"
          }
          values={groupOptions}
          onSelect={handleGroupChange}
        />
        {selectedGroup && (
          <div className="flex flex-col space-y-3">
            <label className="text-sm">Gruppenmitglied auswählen</label>
            <Dropdown
              title={
                selectedChild
                  ? `${selectedChild.display_name}`
                  : "-- Gruppenmitglied auswählen --"
              }
              values={memberOptions}
              onSelect={handleChildChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};
