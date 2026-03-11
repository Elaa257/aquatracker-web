import Link from "next/link";

export default function Home() {
  const userId = 4; /*TODO: replace*/

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Link
        href={`/profile/${userId}`}
        className="text-indigo-600 hover:underline"
      >
        Zum Profil
      </Link>

      <Link
        href={`/component_showcase`}
        className="text-indigo-600 hover:underline"
      >
        Components
      </Link>
    </div>
  );
}
