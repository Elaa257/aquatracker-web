"use client";

import {useState} from "react";
import {PerformanceData, PerformanceDataType} from "@/types/dto/PerformanceData";
import Modal from "@/components/basic/modal";
import {ColorVariant} from "@/types/theme/color_variants";

interface TimeTableProps {
    data: PerformanceData[],
    type: PerformanceDataType,
    childName?: string | undefined
}

export const TimeTable = ({data, type, childName}: TimeTableProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState<PerformanceData | null>(null);

    const openModal = (row: PerformanceData) => {
        setSelectedRow(row);
        setIsModalOpen(true);
    };

    return (
        <div>
            <h2 className="text-lg font-semibold mb-4">
                {type === PerformanceDataType.training ? <> Deine Trainingsergebnisse </> : <> Deine Wettkampfergebnisse </>}
            </h2>

            <table className="w-full text-sm">
                <thead className="border-b text-gray-500">
                <tr>
                    <th className="text-left py-2">Datum</th>
                    <th className="text-center">Schwimmstil</th>
                    <th className="text-center">Distanz</th>
                    <th className="text-center">Dauer</th>
                    <th className="text-center">Feedback</th>
                    <th></th>
                </tr>
                </thead>

                <tbody>
                {data.map((row, index) => (
                    <tr key={index} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="text-center">{row.training?.date ?? row.competition?.date}</td>
                        <td className="text-center">{row.type}</td>
                        <td className="text-center">{row.distance}</td>
                        <td className="text-center">{row.duration}</td>
                        <td className="text-right text-indigo-600 cursor-pointer hover:underline" onClick={() => openModal(row)}>
                            Anzeigen
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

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