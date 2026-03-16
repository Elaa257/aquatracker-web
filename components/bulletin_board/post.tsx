"use client";

import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { PostProps } from "@/types/bulletin_board/post";

export default function Post(props: PostProps) {
  return (
    <div className="rounded-md border border-card flex flex-row p-5 gap-5">
      <div className="w-12 h-12 mt-1.5 min-w-12" title={props.userName}>
        {props.profilePicture}
      </div>
      <div>
        <div className="flex flex-row justify-between items-center pb-2">
          <h2 className="font-bold text-on-surface">{props.title}</h2>
          {props.showActionButtons && (
            <div>
              <ExclamationTriangleIcon
                onClick={() => props.onReport?.()}
                className="size-4 text-gray-400 hover:text-warning cursor-pointer"
              ></ExclamationTriangleIcon>
            </div>
          )}
        </div>
        <span className="dark:text-gray-300 text-gray-600">
          {props.children}
        </span>
      </div>
    </div>
  );
}
