import { Card } from "@/components/Card";
import { Goals } from "@/components/Goals";
import { CardWithTabs } from "@/components/CardWithTabs";
import { TimeTable } from "@/components/TimeTable";
import { ChildProfile } from "@/types/dto/UserProfile";
import Image from "next/image";
import {formatGenitive} from "@/app/util/formatGenitive";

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
              <div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] gap-2 p-4 sm:p-6">
                {/* Text */}
                <div className="flex flex-col justify-center gap-3 order-1 md:order-2 text-center md:text-left pt-2">
                  <h2 className="text-base md:text-lg font-semibold text-on-surface">
                    Wettkämpfe kommen bald!
                  </h2>

                  <p className="text-sm md:text-base text-on-surface-alt">
                    Finito bereitet gerade alles für spannende Wettkämpfe vor.
                  </p>

                  <p className="text-sm md:text-base text-on-surface-alt">
                    Bald kannst du hier {formatGenitive(profile.displayName)} Ergebnisse sehen und die
                    Fortschritte verfolgen!
                  </p>
                </div>

                {/* Maskottchen */}
                <div className="flex justify-center items-center order-2 md:order-1">
                  <Image
                    src="/mascot-happy.svg"
                    alt="Maskottchen"
                    width={160}
                    height={160}
                    className="w-12 h-12 md:w-22 md:h-22"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] gap-2 p-4 sm:p-6">
                {/* Text */}
                <div className="flex flex-col justify-center gap-3 order-1 md:order-2 text-center md:text-left pt-2">
                  <h2 className="text-base md:text-lg font-semibold text-on-surface">
                    Wettkämpfe kommen bald!
                  </h2>

                  <p className="text-sm md:text-base text-on-surface-alt">
                    Finito bereitet gerade alles für spannende Wettkämpfe vor
                  </p>

                  <p className="text-sm md:text-base text-on-surface-alt">
                    Bald kannst du hier deine Ergebnisse sehen und deine
                    Fortschritte verfolgen!
                  </p>
                </div>

                {/* Maskottchen */}
                <div className="flex justify-center items-center order-2 md:order-1">
                  <Image
                    src="/mascot-happy.svg"
                    alt="Maskottchen"
                    width={160}
                    height={160}
                    className="w-12 h-12 md:w-22 md:h-22"
                  />
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};
