import { api } from "@/lib/api";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";

export default async function ProfilePage() {
  const profile = await api.getCurrentUserProfile();

  if (!profile) {
    notFound();
  }

  return <ProfilePageClient key={profile.userId} currentProfile={profile} />;
}
