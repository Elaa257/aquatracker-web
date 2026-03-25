import React from "react";
import BlueWave from "@/components/layout/BlueWave";
import { SubPageWrapperProps } from "@/types/components/sub_page_wrapper";

export const SubPageWrapper = ({
  children,
  className,
}: SubPageWrapperProps) => {
  return (
    <div className="relative min-h-screen bg-surface-alt bg- p-3 md:p-8 flex justify-center">
      <BlueWave />
      <div className={`relative z-10 w-full max-w-7xl ${className}`}>
        {children}
      </div>
    </div>
  );
};
