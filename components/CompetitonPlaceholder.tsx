import Image from "next/image";

type CompetitionPlaceholderProps = {
  personalText: string;
};

export const CompetitionPlaceholder = ({
  personalText,
}: CompetitionPlaceholderProps) => {
  return (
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
          {personalText}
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
  );
};
