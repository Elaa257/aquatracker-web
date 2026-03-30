import Image from "next/image";

export const Placeholder = ({
  heading,
  text,
}: {
  heading: string;
  text: string;
}) => {
  return (
    <div className="flex items-center justify-center py-10 text-center text-gray-500">
      <div className="flex flex-col md:flex-row items-center gap-5">
        <div className="flex flex-col gap-2 max-w-md">
          <h2 className="text-lg font-semibold text-gray-800">{heading}</h2>
          <p className="text-base">{text}</p>
        </div>
        <Image
          src={"/mascot-happy.svg"}
          alt="Maskottchen"
          width={160}
          height={160}
          className="w-18 h-18 md:w-35 md:h-35"
        />
      </div>
    </div>
  );
};
