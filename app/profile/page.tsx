import { auth as real } from "@/lib/api/auth/real";
import { auth as fake } from "@/lib/api/auth/fake";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";

const impl = process.env.USE_FAKE_API === "true" ? fake : real;

export default async function ProfilePage() {
  const profile = await impl.getProfile();

  if (!profile) {
    notFound();
  }

  return <ProfilePageClient currentProfile={profile} />;
}
