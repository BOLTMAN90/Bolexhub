import { Suspense } from "react";
import Link from "next/link";

import { AuthForm } from "@/features/auth/AuthForm";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-16">
      <div className="space-y-6">
        <Suspense fallback={null}>
          <AuthForm mode="login" />
        </Suspense>
        <p className="text-center text-sm text-black/70">
          New here?{" "}
          <Link className="font-medium text-black underline" href="/auth/signup">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
