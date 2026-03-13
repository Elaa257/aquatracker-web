import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Link href={`/profile`} className="text-indigo-600 hover:underline">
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
