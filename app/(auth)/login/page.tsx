import { Suspense } from "react";
import LoginUI from "@/module/auth/components/login-ui";
import { requireUnAuth } from "@/module/auth/utils/auth-utils";

async function UnauthenticatedLogin() {
  await requireUnAuth();

  return (
    <div>
      <LoginUI />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <UnauthenticatedLogin />
    </Suspense>
  );
}
