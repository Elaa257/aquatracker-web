"use client";

import {ProfileCard} from "@/components/ProfileCard";
import {TimeTable} from "@/components/TimeTable";
import {ChildProfile, Profile, Role} from "@/types/dto/UserData";
import {useState} from "react";
import {Goals} from "@/components/Goals";
import {TrainingInfo} from "@/components/TrainingInfo";
import {Card} from "@/components/Card";
import {CardTabs} from "@/components/Tab";
import {formatGenitive} from "@/app/util/formatGenitive";
import {CogIcon} from "@heroicons/react/20/solid";
import {ColorVariant} from "@/types/theme/color_variants";
import Modal from "@/components/basic/modal";
import {Input} from "@/components/Input";
import WaveBackground from "@/components/WaveBackground";

export default function ProfilePageClient ({ profile }: {profile: Profile}) {
    const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(
        profile.role === Role.parent && profile.children.length > 0
            ? profile.children[0]
            : null
    );

    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => {
        setIsModalOpen(true);
    };

    return (
        <div className="relative min-h-screen bg-gray-50 p-8 flex justify-center">

            <WaveBackground />

            <div className="relative z-10 p-10 grid grid-cols-1 md:grid-cols-[400px_minmax(0,1fr)] gap-8 w-full max-w-[1800px] mx-auto">

                <div className="flex flex-col gap-4">
                    <Card>
                        <ProfileCard profile={profile} onChildSelect={setSelectedChild}/>
                    </Card>

                    <Card>
                        {profile.role === Role.child ? (
                            <div className="flex flex-col gap-3">
                                <TrainingInfo group={profile.group}/>
                            </div>
                        ) : profile.role === Role.parent && selectedChild ? (
                            <TrainingInfo group={selectedChild.group}/>
                        ) : null
                        }
                    </Card>
                </div>

                <div>
                    {profile.role !== Role.child &&
                        <div className="flex justify-end mb-1">
                            <button
                                onClick={openModal}
                                className="p-2 rounded hover:bg-gray-200"
                                title="Einstellungen"
                            >
                                <CogIcon className="h-6 w-6 text-gray-600" />
                            </button>
                        </div>
                    }

                    {profile.role === Role.child && (
                        <div className="flex flex-col gap-4">
                            {profile.trainingGoals.length > 0 &&
                                <Card>
                                    <Goals goals={profile.trainingGoals}/>
                                </Card>
                            }

                            <Card>
                                <h2 className="text-lg font-semibold mb-4">
                                    Deine Ergebnisse
                                </h2>

                                <CardTabs
                                    tabs={[
                                        {
                                            id: "training",
                                            label: "Training",
                                            content: profile.trainingData.length > 0 ? (
                                                <TimeTable data={profile.trainingData} />
                                            ) : <p>Keine Trainingsdaten vorhanden</p>,
                                        },
                                        {
                                            id: "competition",
                                            label: "Wettkampf",
                                            content: profile.competitionData.length > 0 ? (
                                                <TimeTable data={profile.competitionData} />
                                            ) : <p>Keine Wettkampfdaten vorhanden</p>,
                                        },
                                    ]}
                                />
                            </Card>
                        </div>
                    )}

                    {profile.role === Role.parent && selectedChild && (
                        <div className="flex flex-col gap-4">

                            {selectedChild.trainingGoals.length > 0 &&
                                <Card>
                                    <Goals goals={selectedChild.trainingGoals} childName={selectedChild.firstname}/>
                                </Card>
                            }

                            <Card>
                                <h2 className="text-lg font-semibold mb-4">
                                    {formatGenitive(selectedChild.firstname)} Ergebnisse
                                </h2>

                                <CardTabs
                                    tabs={[
                                        {
                                            id: "training",
                                            label: "Training",
                                            content: selectedChild.trainingData.length > 0 ? (
                                                <TimeTable data={selectedChild.trainingData} />
                                            ) : <p>Keine Trainingsdaten vorhanden</p>,
                                        },
                                        {
                                            id: "competition",
                                            label: "Wettkampf",
                                            content: selectedChild.competitionData.length > 0 ? (
                                                <TimeTable data={selectedChild.competitionData} />
                                            ) : <p>Keine Wettkampfdaten vorhanden</p>,
                                        },
                                    ]}
                                />
                            </Card>
                        </div>
                    )}
                </div>
            </div>

            {isModalOpen && (
                <Modal
                    open = {isModalOpen}
                    setOpen = {setIsModalOpen}
                    title = {`Profil bearbeiten`}
                    colorVariant = {ColorVariant.DEFAULT}
                    onSubmit={() => console.log("Bestätigt")}
                    submitText="Speichern"
                    cancelText="Abbrechen"
                >
                    <Input label="Vorname" value={profile.firstname} />
                    <Input label="Nachname" value={profile.lastname} />
                </Modal>
            )}
        </div>
    );
};