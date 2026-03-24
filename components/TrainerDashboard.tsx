"use client";

import { useState } from "react";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { ChildProfile } from "@/types/dto/UserProfile";
import { TrainingGoal } from "@/types/dto/TrainingGoal";
import { TrainerFeedbackTab } from "@/components/TrainerFeedbackTab";

export const TrainerDashboard = ({
  group,
  selectedChild,
}: {
  group: TrainingGroup;
  selectedChild: ChildProfile | null;
}) => {
  // TODO: connect to backend
  const [localGoalsByChildId, setLocalGoalsByChildId] = useState<
    Record<number, TrainingGoal[]>
  >({});
  const [goalStatusOverrides, setGoalStatusOverrides] = useState<
    Record<number, boolean>
  >({});

  const getChildGoals = (child: ChildProfile): TrainingGoal[] => {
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

  const allTrainingData = group.members.flatMap((member) =>
    member.trainingData.map((data) => ({
      ...data,
      memberName: member.displayName,
    })),
  );

  const allCompetitionData = group.members.flatMap((member) =>
    member.competitionData.map((data) => ({
      ...data,
      memberName: member.displayName,
    })),
  );

  return (
    <div className="flex flex-col gap-4 w-full">
      {selectedChild ? (
        <CardWithTabs
          tabs={[
            {
              name: "Training",
              content:
                selectedChild.trainingData.length > 0 ? (
                  <TimeTable
                    data={selectedChild.trainingData}
                    isTrainer={true}
                    memberName={selectedChild.displayName}
                  />
                ) : (
                    <TimeTable
                        data={undefined}
                        isTrainer={true}
                        memberName={selectedChild.displayName}
                    />
                    /*
                  <p className="p-4 sm:p-6 text-sm text-gray-500">
                    Keine Trainingsdaten vorhanden
                  </p>*/
                ),
            },
            {
              name: "Wettkampf",
              content:
                selectedChild.competitionData.length > 0 ? (
                  <TimeTable
                    data={selectedChild.competitionData}
                    isTrainer={true}
                    memberName={selectedChild.displayName}
                  />
                ) : (
                  <p className="p-4 sm:p-6 text-sm text-gray-500">
                    Keine Wettkampfdaten vorhanden
                  </p>
                ),
            },
            {
              name: "Feedback",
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
                    data={allTrainingData}
                    showName={true}
                    isTrainer={true}
                    addDisabledReason="Bitte wähle zuerst ein Gruppenmitglied aus."
                  />
                ) : (
                  <p className="p-4 sm:p-6 text-sm text-gray-500">
                    Keine Trainingsdaten vorhanden
                  </p>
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
                  />
                ) : (
                  <p className="p-4 sm:p-6 text-sm text-gray-500">
                    Keine Wettkampfdaten vorhanden
                  </p>
                ),
            },
            {
              name: "Feedback",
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
    </div>
  );
};
