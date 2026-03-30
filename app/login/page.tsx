import LoginForm from "@/components/Login";
import { SubPageWrapper } from "@/components/layout/SubPageWrapper";

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ callback?: string }>;
}) {
  const { callback } = await searchParams;
  return (
    <SubPageWrapper className="flex flex-col items-center pt-10">
      <LoginForm callbackUrl={callback} />
    </SubPageWrapper>
  );
}
