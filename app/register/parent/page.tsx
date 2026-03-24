import RegisterForm from "@/components/RegisterForm";
import {SubPageWrapper} from "@/components/layout/SubPageWrapper";

export default function RegisterParent() {
  return (
      <SubPageWrapper className="flex flex-col items-center pt-10">
          <RegisterForm role="parent" />
      </SubPageWrapper>
  );
}
