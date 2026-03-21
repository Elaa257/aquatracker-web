import { getCurrentUserProfile } from "@/app/api";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";
import { getClubs, getCurrentUser } from "@/lib/actions";
import { ProfileType } from "@/types/dto/UserProfile";

export default async function ProfilePage() {
  const profile: ProfileType = await getCurrentUser();

  if (!profile) {
    notFound();
  }
  const clubs = profile.role === "trainer" ? await getClubs() : [];
  return <ProfilePageClient currentProfile={profile} clubs={clubs} />;
}
