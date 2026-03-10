import { getCurrentUser } from "@/lib/actions";

export default async function Profile() {
    const profile = await getCurrentUser();
    return (
        <div className="flex h-screen items-center justify-center bg-green-50">
            <h1 className="text-3xl font-bold text-gray-800">Profile Page</h1>
        </div>
    );
}