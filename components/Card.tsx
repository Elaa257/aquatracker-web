import React from "react";
import { CardProps } from "@/types/components/card_props";

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div className={`bg-white rounded-xl shadow p-6 ${className}`}>
      {children}
    </div>
  );
};
