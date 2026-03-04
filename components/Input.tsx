/*TODO: remove*/
import {InputHTMLAttributes} from "react";

export const Input = ({ label, ...props }: {label: string}  & InputHTMLAttributes<HTMLInputElement>) => {
    return (
        <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">{label}</label>
            <input
                {...props}
                className="rounded-md border border-gray-300 px-3 py-1 text-sm
                   focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
        </div>
    );
};
