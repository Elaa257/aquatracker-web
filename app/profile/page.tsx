import { getProfile } from "@/lib/api/auth/actions";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";

export default async function ProfilePage() {
  const profile = await getProfile();

  if (!profile) {
    notFound();
  }

  return <ProfilePageClient currentProfile={profile} />;
}
