"use client";

import { useState } from "react";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { ChildProfile } from "@/types/dto/UserProfile";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { TrainerFeedbackTab } from "@/components/TrainerFeedbackTab";
import { ColorVariant } from "@/types/theme/color_variants";
import { PlusIcon } from "@heroicons/react/20/solid";
import Button from "@/components/basic/button";
import { AddPerformanceModal } from "@/components/AddPerformanceModal";
import { createPerformance } from "@/lib/clientApi";
import { PerformanceWithMember } from "@/types/dto/PerformanceData";
import { toast } from "sonner";

export const TrainerDashboard = ({
  group,
  selectedChild,
}: {
  group: TrainingGroup;
  selectedChild: ChildProfile | null;
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [isCompetition, setIsCompetition] = useState(false);

  const [trainingEntries, setTrainingEntries] = useState<
    PerformanceWithMember[]
  >([]);
  const [competitionEntries, setCompetitionEntries] = useState<
    PerformanceWithMember[]
  >([]);

  const [allTrainingData] = useState<PerformanceWithMember[]>([]);

  const [allCompetitionData] = useState<PerformanceWithMember[]>([]);

  const handleOpenAddModal = () => {
    setIsAddModalOpen(true);
  };

  // TODO: connect to backend
  const [localGoalsByChildId, setLocalGoalsByChildId] = useState<
    Record<number, TrainingGoal[]>
  >({});
  const [goalStatusOverrides, setGoalStatusOverrides] = useState<
    Record<number, boolean>
  >({});

  const getChildGoals = (child: ChildProfile): TrainingGoal[] => {
    if (!child.trainingGoals) return [];
    const staticGoals = child.trainingGoals.map((g) =>
      goalStatusOverrides[g.id] !== undefined
        ? { ...g, status: goalStatusOverrides[g.id] }
        : g,
    );
    const localGoals = (localGoalsByChildId[child.userId] ?? []).map((g) =>
      goalStatusOverrides[g.id] !== undefined
        ? { ...g, status: goalStatusOverrides[g.id] }
        : g,
    );
    return [...staticGoals, ...localGoals];
  };

  const handleAddGoal = (goal: TrainingGoal) => {
    setLocalGoalsByChildId((prev) => ({
      ...prev,
      [goal.childId]: [...(prev[goal.childId] ?? []), goal],
    }));
  };

  const handleToggleGoal = (goalId: number, currentStatus: boolean) => {
    setGoalStatusOverrides((prev) => ({
      ...prev,
      [goalId]: !currentStatus,
    }));
  };

  console.debug("[TrainerDashboard] selectedChild:", selectedChild);

  return (
    <div className="flex flex-col gap-4 w-full">
      {selectedChild ? (
        <CardWithTabs
          tabs={[
            {
              name: "Training",
              content:
                (selectedChild.trainingData ?? []).length > 0 ? (
                  <TimeTable
                    data={[
                      ...(selectedChild.trainingData ?? []),
                      ...trainingEntries,
                    ]}
                    isTrainer={true}
                    memberName={selectedChild.displayName}
                    onAddClickAction={handleOpenAddModal}
                  />
                ) : (
                  <div>
                    <p className="p-4 sm:p-6 text-sm text-gray-500">
                      Keine Trainingsdaten vorhanden
                    </p>
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      isIconButton
                      onClick={handleOpenAddModal}
                    >
                      <PlusIcon className="size-6" />
                    </Button>
                  </div>
                ),
            },
            {
              name: "Wettkampf",
              content:
                (selectedChild.competitionData ?? []).length > 0 ? (
                  <TimeTable
                    data={[
                      ...(selectedChild.competitionData ?? []),
                      ...competitionEntries,
                    ]}
                    isTrainer={true}
                    memberName={selectedChild.displayName}
                    onAddClickAction={() => {
                      setIsCompetition(true);
                      handleOpenAddModal();
                    }}
                  />
                ) : (
                  <div>
                    <p className="p-4 sm:p-6 text-sm text-gray-500">
                      Keine Wettkampfdaten vorhanden
                    </p>
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      isIconButton
                      onClick={() => {
                        setIsCompetition(true);
                        handleOpenAddModal();
                      }}
                    >
                      <PlusIcon className="size-6" />
                    </Button>
                  </div>
                ),
            },
            {
              name: "Trainingsziele",
              content: (
                <TrainerFeedbackTab
                  selectedChild={selectedChild}
                  goals={getChildGoals(selectedChild)}
                  onAddGoal={handleAddGoal}
                  onToggleGoal={handleToggleGoal}
                />
              ),
            },
          ]}
        />
      ) : (
        <CardWithTabs
          tabs={[
            {
              name: "Training",
              content:
                allTrainingData.length > 0 ? (
                  <TimeTable
                    data={[]}
                    showName={true}
                    isTrainer={true}
                    addDisabledReason="Bitte wähle zuerst ein Gruppenmitglied aus."
                    onAddClickAction={handleOpenAddModal}
                  />
                ) : (
                  <div>
                    <p className="p-4 sm:p-6 text-sm text-gray-500">
                      Keine Trainingsdaten vorhanden
                    </p>
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      isIconButton
                      onClick={() => {
                        if (!selectedChild) {
                          toast.warning("Bitte wähle zuerst ein Kind aus.");
                          return;
                        }
                        handleOpenAddModal();
                      }}
                    >
                      <PlusIcon className="size-6" />
                    </Button>
                  </div>
                ),
            },
            {
              name: "Wettkampf",
              content:
                allCompetitionData.length > 0 ? (
                  <TimeTable
                    data={allCompetitionData}
                    showName={true}
                    isTrainer={true}
                    addDisabledReason="Bitte wähle zuerst ein Gruppenmitglied aus."
                    onAddClickAction={() => {
                      setIsCompetition(true);
                      handleOpenAddModal();
                    }}
                  />
                ) : (
                  <div>
                    <p className="p-4 sm:p-6 text-sm text-gray-500">
                      Keine Wettkampfdaten vorhanden
                    </p>
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      isIconButton
                      onClick={() => {
                        if (!selectedChild) {
                          toast.warning("Bitte wähle zuerst ein Kind aus.");
                          return;
                        }
                        setIsCompetition(true);
                        handleOpenAddModal();
                      }}
                    >
                      <PlusIcon className="size-6" />
                    </Button>
                  </div>
                ),
            },
            {
              name: "Trainingsziele",
              content: (
                <TrainerFeedbackTab
                  selectedChild={null}
                  goals={[]}
                  onAddGoal={handleAddGoal}
                  onToggleGoal={handleToggleGoal}
                />
              ),
            },
          ]}
        />
      )}

      {isAddModalOpen && (
        <AddPerformanceModal
          open={isAddModalOpen}
          setOpen={setIsAddModalOpen}
          gruppe={group.name}
          kind={selectedChild?.displayName}
          onAdd={async (formData) => {
            if (selectedChild) {
              try {
                const performance = await createPerformance({
                  groupId: group.group_id,
                  childId: selectedChild.userId,
                  swimStyle: formData.swimStyle,
                  distanceM: formData.distanceM,
                  date: formData.date,
                  timeMS: formData.timeMS,
                  feedback: formData.feedback,
                });
                const newEntry: PerformanceWithMember = {
                  ...performance,
                  memberName: selectedChild.displayName,
                };
                if (isCompetition) {
                  setCompetitionEntries((prev) => [...prev, newEntry]);
                  setIsCompetition(false);
                } else {
                  setTrainingEntries((prev) => [...prev, newEntry]);
                }
              } catch {
                toast.error("Eintrag konnte nicht gespeichert werden.");
              }
            } else {
              // Fallback: local-only entry (no groupId/childId available)
              const newEntry: PerformanceWithMember = {
                id: Date.now(),
                childId: 0,
                training: {
                  id: 0,
                  group: {} as TrainingGroup,
                  date: formData.date,
                },
                competition: undefined,
                swimStyle: formData.swimStyle,
                distanceM: formData.distanceM,
                timeMS: formData.timeMS,
                feedback: formData.feedback,
              };
              if (isCompetition) {
                setCompetitionEntries((prev) => [...prev, newEntry]);
                setIsCompetition(false);
              } else {
                setTrainingEntries((prev) => [...prev, newEntry]);
              }
            }
            setIsAddModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
