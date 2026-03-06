import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {

    return (
        <div className="relative min-h-screen flex flex-col">

            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/background.jpg')" }}
            />

            <div className="absolute inset-0 bg-black/30" />

            <div className="relative z-10 flex flex-col min-h-screen">

                <Header/>

                <main className="flex-1 flex items-center justify-center text-white">
                    <div className="text-center backdrop-blur-sm bg-black/30 p-10 rounded-xl">
                        <h2 className="text-4xl font-bold mb-4">Willkommen</h2>
                        <p className="mb-6">Das ist meine Landing Page.</p>

                    </div>
                </main>

                <Footer/>
            </div>
        </div>
    );
}
