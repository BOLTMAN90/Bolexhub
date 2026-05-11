import { GooglePayCheckoutClient } from "@/features/checkout/GooglePayCheckoutClient";
import { getRequiredUser } from "@/lib/auth";

export default async function GooglePayCheckoutPage() {
  await getRequiredUser();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <GooglePayCheckoutClient />
    </main>
  );
}
