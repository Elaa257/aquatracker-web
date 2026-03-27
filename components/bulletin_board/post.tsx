"use client";

import { ExclamationTriangleIcon, TrashIcon } from "@heroicons/react/20/solid";
import { PostProps } from "@/types/bulletin_board/post";

export default function Post(props: PostProps) {
  return (
    <div className="relative rounded-md border border-card flex flex-row p-5 gap-5">
      {(props.showActionButtons || props.showDelete) && (
        <div className="absolute top-3 right-3 flex flex-row gap-2">
          {props.showDelete && (
            <TrashIcon
              onClick={() => props.onDelete?.()}
              className="size-4 text-gray-400 hover:text-error cursor-pointer"
            />
          )}
          {props.showActionButtons && (
            <ExclamationTriangleIcon
              onClick={() => props.onReport?.()}
              className="size-4 text-gray-400 hover:text-warning cursor-pointer"
            />
          )}
        </div>
      )}
      <div className="w-12 h-12 mt-1.5 min-w-12" title={props.userName}>
        {props.profilePicture}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2 pr-14">
          <h2 className="font-bold text-on-surface">{props.title}</h2>
          {props.date && (
            <span className="text-xs text-gray-400 shrink-0">
              {new Date(props.date).toLocaleDateString("de-DE", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </span>
          )}
        </div>
        <hr className="my-2 border-card" />
        <span className="dark:text-gray-300 text-gray-600">
          {props.children}
        </span>
      </div>
    </div>
  );
}
