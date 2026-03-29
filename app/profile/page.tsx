import { getProfile } from "@/services/auth";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export default async function ProfilePage() {
  const profile = await getProfile();

  if (!profile) {
    notFound();
  }

  return (
    <Suspense fallback={<div>Lade Profil...</div>}>
      <ProfilePageClient currentProfile={profile} />
    </Suspense>
  );
}
