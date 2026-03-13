import { getCurrentUserProfile } from "@/app/api/FakeApi";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";

export default async function ProfilePage() {
  const profile = await getCurrentUserProfile();

  if (!profile) {
    notFound();
  }

  return <ProfilePageClient currentProfile={profile} />;
}
