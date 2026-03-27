import { Card } from "@/components/Card";
import { Goals } from "@/components/Goals";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { ChildProfile } from "@/types/dto/UserProfile";
import { formatGenitive } from "@/app/util/formatGenitive";
import { CompetitionPlaceholder } from "@/components/CompetitonPlaceholder";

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
                <p className="p-4 sm:p-6 text-sm text-on-surface">
                  Keine Trainingsdaten vorhanden
                </p>
              ),
          },
          {
            name: "Wettkampf",
            content: isParent ? (
              <CompetitionPlaceholder
                personalText={`Bald kannst du hier ${formatGenitive(profile.displayName)} Ergebnisse sehen und die
                    Fortschritte verfolgen!`}
              />
            ) : (
              <CompetitionPlaceholder
                personalText={`Bald kannst du hier deine Ergebnisse sehen und deine
                    Fortschritte verfolgen!`}
              />
            ),
          },
        ]}
      />
    </div>
  );
};
