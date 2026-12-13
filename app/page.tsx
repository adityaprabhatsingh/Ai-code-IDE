
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireAuth } from "@/module/auth/utils/auth-utils";

async function AuthenticatedHome() {
    await requireAuth();
    redirect("/dashboard");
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
