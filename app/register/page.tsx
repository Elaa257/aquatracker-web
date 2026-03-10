import RegisterForm from "@/components/RegisterForm";
import { registerAction } from "@/lib/actions";
import React from "react";

const roles = ["Trainer", "Parent", "Child"];

export default function Register() {
  return (
    <div className="flex h-screen items-center justify-center bg-blue-50">
      <RegisterForm />
    </div>
  );
}
