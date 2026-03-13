import React from "react";
import BlueWave from "@/components/BlueWave";

interface SubPageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const SubPageWrapper = ({
  children,
  className,
}: SubPageWrapperProps) => {
  return (
    <div className="relative min-h-screen bg-gray-50 p-3 md:p-8 flex justify-center">
      <BlueWave />
      <div className={`relative z-10 ${className}`}>{children}</div>
    </div>
  );
};
