import { Suspense } from "react";
import Link from "next/link";

import { AuthForm } from "@/features/auth/AuthForm";

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-16">
      <div className="space-y-6">
        <Suspense fallback={null}>
          <AuthForm mode="signup" />
        </Suspense>
        <p className="text-center text-sm text-black/70">
          Already have an account?{" "}
          <Link className="font-medium text-black underline" href="/auth/login">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
