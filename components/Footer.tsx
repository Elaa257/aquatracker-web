import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full px-6 py-4 bg-white text-gray-500 flex items-center justify-center">
            <Link className="hover:underline" href="">Datenschutz</Link>
            <span className="mx-2">|</span>
            <Link className="hover:underline" href="">Impressum</Link>

            <div className="flex items-center gap-2 ml-auto">
                <p>© 2026 AquaTacker</p>
            </div>
        </footer>
    );
}