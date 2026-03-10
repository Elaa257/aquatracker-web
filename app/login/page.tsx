import LoginForm from "@/components/Login";
import { getCurrentUser, loginAction } from "@/lib/actions";

const roles = ["Trainer", "Parent", "Child"];

export default function Login() {


    return (
        <div className="flex h-screen items-center justify-center bg-blue-50">
            <LoginForm />
        </div>
    );
}