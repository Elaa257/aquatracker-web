"use client";

import { useEffect, useState } from "react";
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
import { getGoals, createGoal, updateGoal } from "@/lib/clientApi";
import { PerformanceWithMember } from "@/types/dto/PerformanceData";
import { toast } from "sonner";
import { Placeholder } from "@/components/Placeholder";
import { usePerformances } from "@/hooks/usePerformances";

export const TrainerDashboard = ({
  group,
  selectedChild,
}: {
  group: TrainingGroup;
  selectedChild: ChildProfile | null;
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [isCompetition, setIsCompetition] = useState(false);

  const [allTrainingData, setAllTrainingData] = useState<
    PerformanceWithMember[]
  >([]);
  const [allCompetitionData, setAllCompetitionData] = useState<
    PerformanceWithMember[]
  >([]);

  const { getPerformances, createPerformances } = usePerformances();

  useEffect(() => {
    getPerformances(group.group_id, selectedChild?.userId ?? undefined);
    const unsubscribe = usePerformances.subscribe((state) => {
      const allTrainings = state.performances.filter(
        (p) => p.type === "training",
      );
      const allCompetitions = state.performances.filter(
        (p) => p.type === "competition",
      );
      setAllTrainingData(allTrainings);
      setAllCompetitionData(allCompetitions);
    });
    return () => unsubscribe();
  }, [selectedChild?.userId, group.group_id, getPerformances]);

  const handleOpenAddModal = () => {
    setIsAddModalOpen(true);
  };

  const [fetchedGoals, setFetchedGoals] = useState<TrainingGoal[]>([]);

  useEffect(() => {
    const childId = selectedChild?.userId ?? null;
    if (!childId) {
      Promise.resolve().then(() => setFetchedGoals([]));
      return;
    }
    getGoals(group.group_id, childId)
      .then(setFetchedGoals)
      .catch((e) => console.error("[TrainerDashboard] goals fetch error:", e));
  }, [selectedChild?.userId, group.group_id]);

  const handleAddGoal = async (goal: TrainingGoal) => {
    if (!selectedChild) return;
    try {
      await createGoal(group.group_id, selectedChild.userId, {
        description: goal.description,
        status: goal.status,
      });
      const updated = await getGoals(group.group_id, selectedChild.userId);
      setFetchedGoals(updated);
    } catch {
      toast.error("Ziel konnte nicht gespeichert werden.");
    }
  };

  const handleToggleGoal = async (goalId: number, currentStatus: boolean) => {
    if (!selectedChild) return;
    const newStatus = !currentStatus;
    const targetGoal = fetchedGoals.find((g) => g.id === goalId);

    if (!targetGoal) {
      return;
    }
    setFetchedGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, status: newStatus } : goal,
      ),
    );

    try {
      await updateGoal(group.group_id, selectedChild.userId, goalId, {
        description: targetGoal.description,
        status: newStatus,
      });
    } catch {
      toast.error("Status konnte nicht aktualisiert werden.");
      setFetchedGoals((prev) =>
        prev.map((goal) =>
          goal.id === goalId ? { ...goal, status: currentStatus } : goal,
        ),
      );
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {selectedChild ? (
        <CardWithTabs
          tabs={[
            {
              name: "Training",
              content:
                allTrainingData.length > 0 ? (
                  <TimeTable
                    data={allTrainingData}
                    isTrainer={true}
                    memberName={selectedChild.displayName}
                    onAddClickAction={handleOpenAddModal}
                  />
                ) : (
                  <div className="p-6 md:p-4 space-y-1 flex flex-col items-center">
                    <Placeholder
                      heading={"Keine Trainingsdaten vorhanden"}
                      text={"Klicke auf das Plus, um Einträge hinzuzufügen"}
                    />
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      onClick={handleOpenAddModal}
                    >
                      <div className="flex gap-2 items-center">
                        <span className={`font-medium text-base`}>
                          Eintrag hinzufügen
                        </span>

                        <PlusIcon className="size-6" />
                      </div>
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
                    isTrainer={true}
                    memberName={selectedChild.displayName}
                    onAddClickAction={() => {
                      setIsCompetition(true);
                      handleOpenAddModal();
                    }}
                  />
                ) : (
                  <div className="p-6 md:p-4 space-y-1 flex flex-col items-center">
                    <Placeholder
                      heading={"Keine Wettkampfdaten vorhanden"}
                      text={"Klicke auf das Plus, um Einträge hinzuzufügen"}
                    />
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      onClick={() => {
                        setIsCompetition(true);
                        handleOpenAddModal();
                      }}
                    >
                      <div className="flex gap-2 items-center">
                        <span className={`font-medium text-base`}>
                          Eintrag hinzufügen
                        </span>

                        <PlusIcon className="size-6" />
                      </div>
                    </Button>
                  </div>
                ),
            },
            {
              name: "Trainingsziele",
              content: (
                <TrainerFeedbackTab
                  selectedChild={selectedChild}
                  goals={fetchedGoals}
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
                    data={allTrainingData}
                    showName={true}
                    isTrainer={true}
                    addDisabledReason="Bitte wähle zuerst ein Gruppenmitglied aus."
                    onAddClickAction={handleOpenAddModal}
                  />
                ) : (
                  <div className="p-6 md:p-4 space-y-1 flex flex-col items-center">
                    <Placeholder
                      heading={"Keine Trainingsdaten vorhanden"}
                      text={"Klicke auf das Plus, um Einträge hinzuzufügen"}
                    />
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      onClick={() => {
                        if (!selectedChild) {
                          toast.warning("Bitte wähle zuerst ein Kind aus.");
                          return;
                        }
                        handleOpenAddModal();
                      }}
                    >
                      <div className="flex gap-2 items-center">
                        <span className={`font-medium text-base`}>
                          Eintrag hinzufügen
                        </span>

                        <PlusIcon className="size-6" />
                      </div>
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
                  <div className="p-6 md:p-4 space-y-1 flex flex-col items-center">
                    <Placeholder
                      heading={"Keine Wettkampfdaten vorhanden"}
                      text={"Klicke auf das Plus, um Einträge hinzuzufügen"}
                    />
                    <Button
                      colorVariant={ColorVariant.DEFAULT}
                      onClick={() => {
                        if (!selectedChild) {
                          toast.warning("Bitte wähle zuerst ein Kind aus.");
                          return;
                        }
                        setIsCompetition(true);
                        handleOpenAddModal();
                      }}
                    >
                      <div className="flex gap-2 items-center">
                        <span className={`font-medium text-base`}>
                          Eintrag hinzufügen
                        </span>

                        <PlusIcon className="size-6" />
                      </div>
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
                await createPerformances({
                  groupId: group.group_id,
                  childId: selectedChild.userId,
                  swimStyle: formData.swimStyle,
                  date: formData.date,
                  distanceM: formData.distanceM,
                  timeMS: formData.timeMS,
                  feedback: formData.feedback,
                  type: isCompetition ? "competition" : "training",
                });
              } catch {
                toast.error("Eintrag konnte nicht gespeichert werden.");
              }
            }
            setIsAddModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
