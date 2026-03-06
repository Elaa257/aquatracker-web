import React, { ReactNode } from "react";

interface CardWithHeadingProps {
    heading: string,
    children: ReactNode;
    className?: string;
}

export const CardWithHeading = ({ heading, children, className = "" }: CardWithHeadingProps) => {
    return (
        <div
            className={`bg-white/80 rounded-xl shadow py-4 w-xs ${className}`}
        >
            <h2 className="px-6">{heading}</h2>

            <hr className="border-primary w-full mb-3 mt-3" />

            <div className="px-8">
                {children}
            </div>
        </div>
    );
};