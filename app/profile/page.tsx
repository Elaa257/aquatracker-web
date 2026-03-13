import { getUserById } from "@/app/api/FakeApi";
import ProfilePageClient from "./ProfilePageClient";
import { notFound } from "next/navigation";
import { auth } from "@/lib/sessions";

export default async function ProfilePage() {

  const profile = await getUserById(3);

  if (!profile) {
    notFound();
  }

  return <ProfilePageClient profile={profile} />;
}
