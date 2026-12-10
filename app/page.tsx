import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { requireAuth } from "@/module/auth/utils/auth-utils";

async function AuthenticatedHome() {
  await requireAuth();

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Button>hello world</Button>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen text-sm text-muted-foreground">
          Loading...
        </div>
      }
    >
      <AuthenticatedHome />
    </Suspense>
  );
}
