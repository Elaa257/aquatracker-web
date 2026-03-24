import RegisterForm from "@/components/RegisterForm";
import {SubPageWrapper} from "@/components/layout/SubPageWrapper";

export default function RegisterTrainer() {
  return (
      <SubPageWrapper className="flex flex-col items-center pt-10">
          <RegisterForm role="trainer" />
      </SubPageWrapper>
  );
}
