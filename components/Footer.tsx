import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full px-6 py-4 bg-surface text-on-surface-alt flex items-center justify-center z-30">
      <Link className="hover:underline" href="/privacy">
        Datenschutz
      </Link>
      <span className="mx-2">|</span>
      <Link className="hover:underline" href="/impressum">
        Impressum
      </Link>

      <div className="flex items-center gap-2 ml-auto">
        <p>© 2026 AquaTracker</p>
      </div>
    </footer>
  );
}
