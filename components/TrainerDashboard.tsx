import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import { ChildProfile } from "@/types/dto/UserProfile";

export const TrainerDashboard = ({
  group,
  selectedChild,
}: {
  group: TrainingGroup;
  selectedChild: ChildProfile | null;
}) => {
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
    <div className="flex flex-col gap-4">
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
                  <p className="mt-4">Keine Trainingsdaten vorhanden</p>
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
                  <p className="mt-4">Keine Wettkampfdaten vorhanden</p>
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
                  <p className="mt-4">Keine Trainingsdaten vorhanden</p>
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
                  <p className="mt-4">Keine Wettkampfdaten vorhanden</p>
                ),
            },
          ]}
        />
      )}
    </div>
  );
};
