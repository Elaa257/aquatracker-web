import { Card } from "@/components/Card";
import { Goals } from "@/components/Goals";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { ChildProfile } from "@/types/dto/UserProfile";

export const ChildDashboard = ({
  profile,
  isParent,
}: {
  profile: ChildProfile;
  isParent: boolean;
}) => {
  return (
    <div className="flex flex-col gap-4">
      {profile.trainingGoals.length > 0 && (
        <Card>
          <Goals
            goals={profile.trainingGoals}
            childName={isParent ? profile.display_name : undefined}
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
                <p className="mt-4">Keine Trainingsdaten vorhanden</p>
              ),
          },
          {
            name: "Wettkampf",
            content:
              profile.competitionData.length > 0 ? (
                <TimeTable data={profile.competitionData} />
              ) : (
                <p className="mt-4">Keine Wettkampfdaten vorhanden</p>
              ),
          },
        ]}
      />
    </div>
  );
};
