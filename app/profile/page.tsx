import { getCurrentUserProfile } from "@/app/api";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";
import { getClubs, getCurrentUser } from "@/lib/actions";

export default async function ProfilePage() {
  const profile = await getCurrentUser();
  const clubs = await getClubs();
  if (!profile) {
    notFound();
  }

  return <ProfilePageClient currentProfile={profile} clubs={clubs} />;
}
