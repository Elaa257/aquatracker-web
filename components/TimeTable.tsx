"use client";

import {useState} from "react";
import {PerformanceData} from "@/types/dto/PerformanceData";
import Modal from "@/components/basic/modal";
import {ColorVariant} from "@/types/theme/color_variants";
import Table from "@/components/basic/table";

interface TimeTableProps {
    data: PerformanceData[],
    childName?: string | undefined
}

export const TimeTable = ({data, childName}: TimeTableProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState<PerformanceData | null>(null);

    const openModal = (row: PerformanceData) => {
        setSelectedRow(row);
        setIsModalOpen(true);
    };

    const columns = [
        { title: "Datum" },
        { title: "Schwimmstil" },
        { title: "Distanz" },
        { title: "Dauer" },
        { title: "Feedback", screenReaderOnly: true },
    ];

    const tableData = data.map((row) => [
        row.training?.date ?? row.competition?.date,
        row.type,
        row.distance,
        row.duration,
        <span
            className="text-indigo-600 cursor-pointer hover:underline"
            onClick={() => openModal(row)}
        >
    Feedback anzeigen
  </span>
    ]);

    return (
        <div>
            <Table
                title=""
                columns={columns}
                data={tableData}
                resultsPerPage={10}
            />

            {/* Modal */}
            {isModalOpen && selectedRow && (
                <Modal
                    open = {isModalOpen}
                    setOpen = {setIsModalOpen}
                    title = {`Feedback vom ${selectedRow.training?.date ?? selectedRow.competition?.date}`}
                    colorVariant = {ColorVariant.DEFAULT}
                    customButtons = {[
                        {
                            label: "Zurück",
                            hasVariantColor: true,
                            onClick: () => setIsModalOpen(false),
                        }
                    ]}
                >
                    <p>{selectedRow.feedback}</p>
                </Modal>
            )}
        </div>
    );
};