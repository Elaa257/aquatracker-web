"use client";

import {
  ExclamationTriangleIcon,
  EllipsisVerticalIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/20/solid";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { PostProps } from "@/types/bulletin_board/post";

export default function Post(props: PostProps) {
  const hasMenu = props.showEdit || props.showDelete || props.showActionButtons;

  return (
    <div
      data-cy="post"
      className="relative rounded-md border border-card flex flex-row p-5 gap-5"
    >
      {hasMenu && (
        <div className="absolute top-3 right-3">
          <Menu as="div" className="relative">
            <MenuButton
              data-cy="post-menu-btn"
              className="flex items-center rounded p-0.5 text-gray-400 hover:text-on-surface cursor-pointer"
            >
              <EllipsisVerticalIcon className="size-5" />
            </MenuButton>

            <MenuItems
              transition
              className="absolute right-0 z-10 mt-1 w-44 rounded-md shadow-lg bg-surface outline-1 outline-black/5 dark:outline-white/10 transition data-closed:scale-95 data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
            >
              <div className="py-1">
                {props.showEdit && (
                  <MenuItem>
                    <button
                      data-cy="post-edit"
                      onClick={() => props.onEdit?.()}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 data-focus:bg-card data-focus:text-gray-900 dark:data-focus:text-white cursor-pointer"
                    >
                      <PencilIcon className="size-4 text-gray-400" />
                      Bearbeiten
                    </button>
                  </MenuItem>
                )}
                {props.showDelete && (
                  <MenuItem>
                    <button
                      data-cy="post-delete"
                      onClick={() => props.onDelete?.()}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-error data-focus:bg-card cursor-pointer"
                    >
                      <TrashIcon className="size-4" />
                      Löschen
                    </button>
                  </MenuItem>
                )}
                {props.showActionButtons && (
                  <MenuItem>
                    <button
                      data-cy="post-report"
                      onClick={() => props.onReport?.()}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-warning data-focus:bg-card cursor-pointer"
                    >
                      <ExclamationTriangleIcon className="size-4" />
                      Melden
                    </button>
                  </MenuItem>
                )}
              </div>
            </MenuItems>
          </Menu>
        </div>
      )}

      <div className="w-12 h-12 mt-1.5 min-w-12" title={props.userName}>
        {props.profilePicture}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2 pr-8">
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
