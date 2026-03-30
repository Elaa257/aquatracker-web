"use client";

import { useState } from "react";
import {
  PerformanceData,
  PerformanceWithMember,
} from "@/types/dto/PerformanceData";
import Modal from "@/components/basic/modal";
import { ColorVariant } from "@/types/theme/color_variants";
import Table from "@/components/basic/table";
import { formatMilliseconds } from "@/app/util/formatMiliseconds";
import Button from "@/components/basic/button";
import { PlusIcon } from "@heroicons/react/20/solid";
import { toast } from "sonner";

export const TimeTable = ({
  data,
  showName,
  isTrainer,
  addDisabledReason,
  onAddClickAction,
}: {
  data?: PerformanceWithMember[];
  showName?: boolean;
  isTrainer?: boolean;
  addDisabledReason?: string;
  memberName?: string;
  groupId?: number;
  childId?: number;
  onAddClickAction?: () => void;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<PerformanceData | null>(null);

  const openModal = (row: PerformanceData) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    if (addDisabledReason) {
      toast.warning(addDisabledReason);
      return;
    }
    onAddClickAction?.();
  };

  const columns = [
    ...(showName ? [{ title: "Name" }] : []),
    { title: "Datum" },
    { title: "Schwimmstil" },
    { title: "Distanz" },
    { title: "Zeit (min:sec.ms)" },
    { title: "Feedback", screenReaderOnly: true },
  ];

  const tableData = data
    ? data.map((row) => [
        ...(showName ? [row.memberName] : []),
        new Date(row.date ?? "").toLocaleDateString("de-DE"),
        row.swimStyle,
        `${row.distanceM} m`,
        formatMilliseconds(row.timeMS),
        <span
          key={row.id}
          className="text-primary cursor-pointer hover:underline"
          onClick={() => openModal(row)}
        >
          Rückmeldung anzeigen
        </span>,
      ])
    : undefined;

  return (
    <div>
      <Table
        title=""
        columns={columns}
        data={tableData}
        resultsPerPage={10}
        bottomTrailing={
          isTrainer ? (
            <Button
              colorVariant={ColorVariant.DEFAULT}
              isIconButton
              onClick={handleAddClick}
            >
              <PlusIcon className="size-6" />
            </Button>
          ) : undefined
        }
      />

      {isModalOpen && selectedRow && (
        <Modal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          title={`Feedback vom ${new Date(selectedRow.date ?? "").toLocaleString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}`}
          colorVariant={ColorVariant.DEFAULT}
          customButtons={[
            {
              label: "Zurück",
              hasVariantColor: true,
              onClick: () => setIsModalOpen(false),
            },
          ]}
        >
          <p>{selectedRow.feedback}</p>
        </Modal>
      )}
    </div>
  );
};
