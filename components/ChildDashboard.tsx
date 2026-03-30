import { Card } from "@/components/Card";
import { Goals } from "@/components/Goals";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { ChildProfile } from "@/types/dto/UserProfile";
import { Placeholder } from "@/components/Placeholder";
import { formatGenitive } from "@/app/util/formatGenitive";

export const ChildDashboard = ({
  profile,
  isParent,
}: {
  profile: ChildProfile;
  isParent: boolean;
}) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      {profile.trainingGoals.length > 0 && (
        <Card className="w-full lg:max-w-4xl">
          <Goals
            goals={profile.trainingGoals}
            childName={isParent ? profile.displayName : undefined}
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
                <Placeholder
                  heading={"Noch keine Trainingsdaten vorhanden"}
                  text={`Hier siehst du Trainingsergebnisse und Fortschritte, sobald ${isParent ? `${formatGenitive(profile.displayName)} Trainer oder Trainerin` : "dein Trainer oder deine Trainerin"} sie eingetragen hat.`}
                />
              ),
          },
          {
            name: "Wettkampf",
            content:
              profile.competitionData.length > 0 ? (
                <TimeTable data={profile.competitionData} />
              ) : (
                <Placeholder
                  heading={"Noch keine Wettkampfdaten vorhanden"}
                  text={`Hier siehst du Wettkampfergebnisse, sobald ${isParent ? `${formatGenitive(profile.displayName)} Trainer oder Trainerin` : "dein Trainer oder deine Trainerin"} sie eingetragen hat.`}
                />
              ),
          },
        ]}
      />
    </div>
  );
};
