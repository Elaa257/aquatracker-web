"use client";

import {ProfileCard} from "@/components/ProfileCard";
import {TimeTable} from "@/components/TimeTable";
import {ChildProfile, Profile, Role} from "@/types/dto/UserData";
import {PerformanceDataType} from "@/types/dto/PerformanceData";
import {useState} from "react";
import {Goals} from "@/components/Goals";
import {TrainingInfo} from "@/components/TrainingInfo";

export default function ProfilePageClient ({ profile }: {profile: Profile}) {
    const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(
        profile.role === Role.parent && profile.children.length > 0
            ? profile.children[0]
            : null
    );

    return (
        <div className="min-h-screen bg-gray-50 p-10 flex justify-center">
            <div className="bg-white rounded-xl shadow p-6 w-full max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-8">
                    <ProfileCard profile={profile} onChildSelect={setSelectedChild}/>

                    {profile.role === Role.child && (
                        <div className="flex flex-col gap-4">
                            <TrainingInfo group={profile.group}/>

                            <Goals goals={profile.trainingGoals}/>

                            { profile.trainingData.length > 0 &&
                                <TimeTable data={profile.trainingData} type={PerformanceDataType.training} />
                            }

                            { profile.competitionData.length > 0 &&
                                <TimeTable data={profile.competitionData} type={PerformanceDataType.competition}/>
                            }
                        </div>
                    )}

                    {profile.role === Role.parent && selectedChild && (
                        <div className="flex flex-col gap-4">
                            <Goals goals={selectedChild.trainingGoals}/>

                            { selectedChild.trainingData.length > 0 &&
                                <TimeTable data={selectedChild.trainingData} type={PerformanceDataType.training} />
                            }
                            { selectedChild.competitionData.length > 0 &&
                                <TimeTable data={selectedChild.competitionData} type={PerformanceDataType.competition}/>
                            }
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};