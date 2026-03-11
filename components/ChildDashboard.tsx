import { Card } from "@/components/Card";
import { Goals } from "@/components/Goals";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { ChildProfile } from "@/types/dto/UserData";

export const ChildDashboard = ({ profile }: { profile: ChildProfile }) => {
  return (
    <div className="flex flex-col gap-4">
      {profile.trainingGoals.length > 0 && (
        <Card>
          <Goals
            goals={profile.trainingGoals}
            childName={profile.displayName}
          />
        </Card>
      )}

      <CardWithTabs
        tabs={[
          {
            name: "Training",
            content:
              profile.trainingData.length > 0 ? (
                <TimeTable data={profile.trainingData} />
              ) : (
                <p>Keine Trainingsdaten vorhanden</p>
              ),
          },
          {
            name: "Wettkampf",
            content:
              profile.competitionData.length > 0 ? (
                <TimeTable data={profile.competitionData} />
              ) : (
                <p>Keine Wettkampfdaten vorhanden</p>
              ),
          },
        ]}
      />
    </div>
  );
};
