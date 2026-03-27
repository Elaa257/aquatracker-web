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
        <h2 className="font-bold text-on-surface pb-2">{props.title}</h2>
        <span className="dark:text-gray-300 text-gray-600">
          {props.children}
        </span>
      </div>
    </div>
  );
}
