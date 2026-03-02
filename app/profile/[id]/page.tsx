import { getUserById } from "@/app/api/FakeApi";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}
export default async function ProfilePage({ params }: PageProps) {
    const { id } = await params;
    const profileId = Number(id);

    const profile = await getUserById(profileId);

    if (!profile) {
        notFound();
    }

    return <ProfilePageClient profile={profile} />;
}