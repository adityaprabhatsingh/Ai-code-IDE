
import { requireAuth } from "@/module/auth/utils/auth-utils";

import { redirect } from "next/navigation";

async function AuthenticatedHome() {
  await requireAuth();

  return redirect('/dashboard')
}

