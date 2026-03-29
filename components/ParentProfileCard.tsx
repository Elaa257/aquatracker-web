import Dropdown from "@/components/basic/dropdown";
import { TextInputType } from "@/types/basic_components/text_input";
import TextInput from "@/components/basic/text_input";
import { ParentProfileCardProps } from "@/types/components/card_props";
import Button from "@/components/basic/button";
import { useProfile } from "@/hooks/useProfile";
import { useEffect, useState } from "react";
import { ParentProfile } from "@/types/dto/UserProfile";

export const ParentProfileCard = ({
  profile,
  onTrainingsGroupSelect,
  selectedChild,
  onChildSelect,
  selectedGroup,
  onAddChild,
}: ParentProfileCardProps) => {
  const { profile: parentProfile } = useProfile();
  const [localChildren, setChildren] = useState(profile.children ?? []);
  const options =
    localChildren.length > 0
      ? localChildren.map((child) => `${child.displayName}`)
      : ["Keine Optionen verfügbar"];

  const handleChildChange = (index: number) => {
    const child = localChildren ? localChildren[index] : null;
    if (child && onChildSelect) onChildSelect(child);
    onTrainingsGroupSelect(null);
  };

  const handleGroupChange = (index: number) => {
    if (!selectedChild || !selectedChild.groups) return;
    const group = selectedChild.groups[index];
    onTrainingsGroupSelect(group);
  };

  useEffect(() => {
    const unsubscribe = useProfile.subscribe((state) => {
      if (state.profile) {
        setChildren((state.profile as ParentProfile).children ?? []);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <div className="flex flex-col space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm">Kind auswählen</label>
          {onAddChild && (
            <Button onClick={onAddChild} className="text-xs px-2 py-1">
              + Kind hinzufügen
            </Button>
          )}
        </div>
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
            value={selectedChild.club?.name}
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
              value={selectedGroup.trainer?.display_name}
              readOnly
              disabled
            />
          )}
        </div>
      )}
    </div>
  );
};
