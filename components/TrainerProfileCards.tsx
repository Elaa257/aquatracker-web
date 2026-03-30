import Dropdown from "@/components/basic/dropdown";
import { useGroup } from "@/hooks/useGroup";
import { useProfile } from "@/hooks/useProfile";
import { TrainerProfileCardProps } from "@/types/components/card_props";
import { ChildProfile, Role, TrainerProfile } from "@/types/dto/UserProfile";
import { useEffect, useState } from "react";

export const TrainerProfileCard = ({
  profile,
  onTrainingsGroupSelect,
  selectedChild,
  onChildSelect,
  selectedGroup,
}: TrainerProfileCardProps) => {
  const { getGroup } = useGroup();
  const [localGroup, setGroup] = useState(
    profile.groups.length > 0 ? profile.groups : [],
  );

  const groupOptions =
    localGroup.length > 0
      ? localGroup.map((group) => `${group.name}`)
      : ["Keine Optionen verfügbar"];

  const memberOptions = selectedGroup?.members
    ? [
        "-- Gruppenmitglied auswählen --",
        ...selectedGroup.members.map((child) => child.display_name),
      ]
    : ["Keine Optionen verfügbar"];

  const handleGroupChange = async (index: number) => {
    const group = localGroup[index];
    if (selectedChild && onChildSelect) {
      onChildSelect(null);
    }
    onTrainingsGroupSelect(group);
    await getGroup(group.group_id);
  };

  const handleChildChange = (index: number) => {
    if (index === 0) {
      if (onChildSelect) onChildSelect(null);
      return;
    }
    const member = selectedGroup?.members?.[index - 1];
    if (member && onChildSelect) {
      onChildSelect({
        userId: member.user_id,
        displayName: member.display_name,
        loginName: member.display_name,
        role: Role.child,
        groups: [],
        trainingData: [],
        competitionData: [],
        trainingGoals: [],
      } as ChildProfile);
    }
  };

  useEffect(() => {
    const unsubscribe = useProfile.subscribe((state) => {
      if (state.profile) {
        setGroup((state.profile as TrainerProfile).groups);
      }
    });
    return () => unsubscribe();
  }, []);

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
                  ? `${selectedChild.displayName}`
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
