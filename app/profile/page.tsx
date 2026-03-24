import { getProfile } from "@/services/auth";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";

export default async function ProfilePage() {
  const profile = await getProfile();

  if (!profile) {
    notFound();
  }

  return <ProfilePageClient key={profile.userId} currentProfile={profile} />;
}
