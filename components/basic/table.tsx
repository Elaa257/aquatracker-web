"use client";

import { SortDirection, TableProps } from "@/types/basic_components/table";
import Pagination from "./pagination";
import { useState } from "react";
import { ArrowDownIcon, ArrowUpIcon } from "@heroicons/react/16/solid";

export default function Table(props: TableProps) {
  const data = props.data ?? [];
  const resultsPerPage = props.resultsPerPage ?? 20;
  const [page, setPage] = useState(1);
  const defaultSortIndex = props.columns.findIndex((col) => col.defaultSort);

  const [sortColumn, setSortColumn] = useState<number | null>(
    defaultSortIndex !== -1 ? defaultSortIndex : null,
  );

  const [sortDirection, setSortDirection] = useState<SortDirection>(
    defaultSortIndex !== -1
      ? props.columns[defaultSortIndex].defaultSort!
      : "asc",
  );

  const sortedData = [...data].sort((a, b) => {
    if (sortColumn === null) return 0;

    const valA = a[sortColumn];
    const valB = b[sortColumn];

    // Try numeric comparison first
    const numA = Number(valA);
    const numB = Number(valB);

    if (!isNaN(numA) && !isNaN(numB)) {
      return sortDirection === "asc" ? numA - numB : numB - numA;
    }

    // Fallback to string comparison
    return sortDirection === "asc"
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  const pageData = sortedData.slice(
    resultsPerPage * (page - 1),
    resultsPerPage * page,
  );
  const pageCount = Math.ceil(data.length / resultsPerPage);

  return (
    <div className="">
      {props.title && (
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-base font-semibold text-gray-900 dark:text-white">
              {props.title}
            </h1>
          </div>
        </div>
      )}
      <div className="mt-4 flow-root">
        <div className="-mx-2 -my-2 overflow-x-auto">
          <div className="inline-block min-w-full py-2 align-middle px-2">
            <div className="overflow-hidden shadow-sm outline-1 outline-black/5 rounded-lg dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
              <table className="relative min-w-full divide-y divide-gray-300 dark:divide-white/15">
                <thead className="bg-gray-50 dark:bg-gray-800/75">
                  <tr>
                    {props.columns.map((value, i) => (
                      <th
                        key={i}
                        scope="col"
                        onClick={() => {
                          if (
                            value.sortable == null ||
                            value.sortable === false
                          )
                            return;

                          setPage(1);

                          if (sortColumn === i) {
                            setSortDirection(
                              sortDirection === "asc" ? "desc" : "asc",
                            );
                          } else {
                            setSortColumn(i);
                            setSortDirection("asc");
                          }
                        }}
                        className={`
                          ${value.sortable ? "cursor-pointer" : ""}
                          select-none py-3.5 pr-3 pl-4 text-left text-sm font-semibold
                          text-gray-900 sm:pl-6 dark:text-gray-200
                          ${value.screenReaderOnly ? "sr-only" : ""}
                        `}
                      >
                        <div className="flex items-center gap-2">
                          <span>{value.title}</span>

                          {value.sortable && (
                            <span className="flex items-center">
                              {sortColumn === i &&
                                (sortDirection === "asc" ? (
                                  <ArrowUpIcon className="size-4" />
                                ) : (
                                  <ArrowDownIcon className="size-4" />
                                ))}
                            </span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white dark:divide-white/10 dark:bg-gray-800/50">
                  {pageData.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className="py-4 pr-3 pl-4 text-sm font-medium whitespace-nowrap text-gray-900 sm:pl-6 dark:text-white"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 flex flex-row justify-between w-full border-t border-t-gray-200 dark:border-t-white/10 gap-2">
                <Pagination
                  max={pageCount}
                  current={page}
                  onChange={setPage}
                  colorVariant={props.colorVariant}
                ></Pagination>
                {props.bottomTrailing}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
