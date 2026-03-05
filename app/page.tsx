import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
    const userId = 2; /*TODO: replace*/

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <Header />

            <main className="hero">
                <h2>Willkommen auf meiner Website</h2>


                <Link
                    href={`/profile/${userId}`}
                    className="text-indigo-600 hover:underline"
                >
                    Zum Profil
                </Link>
            </main>

            <Footer />
        </div>
    );
}
