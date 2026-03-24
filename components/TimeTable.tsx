"use client";

import { useState } from "react";
import {
  PerformanceData,
  PerformanceWithMember,
} from "@/types/dto/PerformanceData";
import { TrainingGroup } from "@/types/dto/TrainingGroup";
import Modal from "@/components/basic/modal";
import { ColorVariant } from "@/types/theme/color_variants";
import Table from "@/components/basic/table";
import { formatMilliseconds } from "@/app/util/formatMiliseconds";
import Button from "@/components/basic/button";
import { PlusIcon } from "@heroicons/react/20/solid";
import { AddPerformanceModal } from "@/components/AddPerformanceModal";
import { toast } from "sonner";
import { createTrainingWithPerformance } from "@/lib/clientApi";

export const TimeTable = ({
  data,
  showName,
  isTrainer,
  addDisabledReason,
  memberName,
  groupId,
  childId,
}: {
  data?: PerformanceWithMember[];
  showName?: boolean;
  isTrainer?: boolean;
  addDisabledReason?: string;
  memberName?: string;
  groupId?: number;
  childId?: number;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<PerformanceData | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [localEntries, setLocalEntries] = useState<PerformanceWithMember[]>([]);

  const allData = data ? [...data, ...localEntries] : undefined;

  const openModal = (row: PerformanceData) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    if (addDisabledReason) {
      toast.warning(addDisabledReason);
      return;
    }
    setIsAddModalOpen(true);
  };

  const columns = [
    ...(showName ? [{ title: "Name" }] : []),
    { title: "Datum" },
    { title: "Schwimmstil" },
    { title: "Distanz" },
    { title: "Zeit (min:sec.ms)" },
    { title: "Feedback", screenReaderOnly: true },
  ];

  const tableData = allData ? allData.map((row) => [
    ...(showName ? [row.memberName] : []),
    row.training?.date ?? row.competition?.date,
    row.swimStyle,
    `${row.distanceM} m`,
    formatMilliseconds(row.timeMS),
    <span
      key={row.id}
      className="text-primary cursor-pointer hover:underline"
      onClick={() => openModal(row)}
    >
      Feedback anzeigen
    </span>,
  ]) : undefined;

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

      {isAddModalOpen && (
        <AddPerformanceModal
          open={isAddModalOpen}
          setOpen={setIsAddModalOpen}
          onAdd={async (formData) => {
            if (groupId != null && childId != null) {
              try {
                const performance = await createTrainingWithPerformance({
                  groupId,
                  childId,
                  swimStyle: formData.swimStyle,
                  distanceM: formData.distanceM,
                  date: formData.date,
                  timeMS: formData.timeMS,
                  feedback: formData.feedback,
                });
                const newEntry: PerformanceWithMember = {
                  ...performance,
                  memberName,
                };
                setLocalEntries((prev) => [...prev, newEntry]);
              } catch {
                toast.error("Leistung konnte nicht gespeichert werden.");
              }
            } else {
              // Fallback: local-only entry (no groupId/childId available)
              const newEntry: PerformanceWithMember = {
                id: Date.now(),
                childId: 0,
                training: {
                  id: 0,
                  group: {} as TrainingGroup,
                  date: formData.date,
                },
                competition: undefined,
                swimStyle: formData.swimStyle,
                distanceM: formData.distanceM,
                timeMS: formData.timeMS,
                feedback: formData.feedback,
                memberName,
              };
              setLocalEntries((prev) => [...prev, newEntry]);
            }
            setIsAddModalOpen(false);
          }}
        />
      )}

      {isModalOpen && selectedRow && (
        <Modal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          title={`Feedback vom ${selectedRow.training?.date ?? selectedRow.competition?.date}`}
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
