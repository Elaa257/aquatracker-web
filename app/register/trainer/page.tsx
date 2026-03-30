import RegisterForm from "@/components/RegisterForm";
import { SubPageWrapper } from "@/components/layout/SubPageWrapper";
import { Suspense } from "react";

export default function RegisterTrainer() {
  return (
    <SubPageWrapper className="flex flex-col items-center pt-3">
      <Suspense fallback={<div>Lade Registrierungsformular...</div>}>
        <RegisterForm role="trainer" />
      </Suspense>
    </SubPageWrapper>
  );
}
