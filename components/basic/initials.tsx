import { InitialsProps } from "@/types/basic_components/initials";

export default function Initials(props: InitialsProps) {
  const getInitials = (name: string) => {
    if (!name) return "";

    const parts = name.trim().split(" ").filter(Boolean);

    if (parts.length === 0) return "";
    if (parts.length === 1) return parts[0][0].toUpperCase();

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const initials = getInitials(props.displayName);
  return (
    <div className="w-full h-full bg-primary text-on-color-variant rounded-full flex justify-center items-center">
      <span className="text-lg">{initials}</span>
    </div>
  );
}
