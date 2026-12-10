import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { requireAuth } from "@/module/auth/utils/auth-utils";
import { LogOut } from "lucide-react";

async function AuthenticatedHome() {
  await requireAuth();

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <LogOut>
        <Button>Logout</Button>
        </LogOut>
    </div>
  );
}

