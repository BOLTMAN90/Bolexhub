"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { formatCurrency } from "@/lib/format/currency";
import { cartItemCount, cartSubtotal, useCartStore } from "@/store/cart-store";

type PrepareResponse = {
  orderId: string;
  total: number;
  subtotal: number;
  discountAmount: number;
  currencyCode: string;
};

type GooglePayWindow = Window & {
  google?: {
    payments?: {
      api?: {
        PaymentsClient: new (config: { environment: "TEST" | "PRODUCTION" }) => {
          isReadyToPay: (req: unknown) => Promise<{ result: boolean }>;
          loadPaymentData: (req: unknown) => Promise<{
            paymentMethodData?: {
              tokenizationData?: { token?: string };
            };
          }>;
        };
      };
    };
  };
};

const BASE_CARD_METHOD = {
  type: "CARD",
  parameters: {
    allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
    allowedCardNetworks: ["VISA", "MASTERCARD"],
  },
} as const;

export function GooglePayCheckoutClient() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const [isReady, setIsReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const count = useMemo(() => cartItemCount(items), [items]);
  const subtotal = useMemo(() => cartSubtotal(items), [items]);

  useEffect(() => {
    const scriptId = "google-pay-script";
    const existing = document.getElementById(scriptId);
    if (existing) {
      setIsReady(true);
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://pay.google.com/gp/p/js/pay.js";
    script.async = true;
    script.onload = () => setIsReady(true);
    script.onerror = () => setStatus("Unable to load Google Pay. Please try again.");
    document.body.appendChild(script);
  }, []);

  const payWithGoogle = async () => {
    if (!hasHydrated || items.length === 0) {
      setStatus("Your cart is empty.");
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const prepareResponse = await fetch("/api/checkout/google-pay/prepare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      const prepareBody = (await prepareResponse.json()) as
        | PrepareResponse
        | { error?: string };

      if (!prepareResponse.ok || !("orderId" in prepareBody)) {
        throw new Error(
          "error" in prepareBody && prepareBody.error
            ? prepareBody.error
            : "Unable to start Google Pay checkout.",
        );
      }

      const googleApi = (window as GooglePayWindow).google?.payments?.api;
      if (!googleApi?.PaymentsClient) {
        throw new Error("Google Pay is unavailable on this browser.");
      }

      const client = new googleApi.PaymentsClient({ environment: "TEST" });
      const cardPaymentMethod = {
        ...BASE_CARD_METHOD,
        tokenizationSpecification: {
          type: "PAYMENT_GATEWAY",
          parameters: {
            gateway: "example",
            gatewayMerchantId: "exampleGatewayMerchantId",
          },
        },
      };

      const ready = await client.isReadyToPay({
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [BASE_CARD_METHOD],
      });

      if (!ready.result) {
        throw new Error("Google Pay is not available for this account/device.");
      }

      const paymentData = await client.loadPaymentData({
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [cardPaymentMethod],
        transactionInfo: {
          totalPriceStatus: "FINAL",
          totalPrice: prepareBody.total.toFixed(2),
          currencyCode: prepareBody.currencyCode,
          countryCode: "US",
        },
        merchantInfo: {
          merchantName: "Bolexhub",
        },
      });

      const token =
        paymentData.paymentMethodData?.tokenizationData?.token ?? undefined;

      const completeResponse = await fetch("/api/checkout/google-pay/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: prepareBody.orderId, paymentToken: token }),
      });
      const completeBody = (await completeResponse.json()) as { error?: string };

      if (!completeResponse.ok) {
        throw new Error(completeBody.error ?? "Unable to confirm payment.");
      }

      clearCart();
      router.push("/checkout/success");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Google Pay checkout failed.";
      setStatus(message);
    } finally {
      setLoading(false);
    }
  };

  if (!hasHydrated) {
    return (
      <section className="rounded-3xl border border-black/10 bg-white p-8">
        <p className="text-black/70">Loading checkout...</p>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="rounded-3xl border border-black/10 bg-white p-8 text-center">
        <p className="text-black/70">Your cart is empty.</p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6 rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-black/60">Google Pay</p>
        <h1 className="text-3xl font-semibold tracking-tight text-black">
          Pay with Google Pay
        </h1>
        <p className="text-black/70">
          You will be prompted to add or use your saved Google Pay details.
        </p>
      </div>

      <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-4">
        <p className="flex items-center justify-between text-sm text-black/70">
          <span>Items</span>
          <span>{count}</span>
        </p>
        <p className="mt-1 flex items-center justify-between text-sm text-black/70">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={payWithGoogle}
        disabled={!isReady || loading}
        className="w-full rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Processing..." : "Pay with Google Pay"}
      </button>

      {status ? <p className="text-sm text-red-700">{status}</p> : null}
      <p className="text-xs text-black/60">
        This flow is running in Google Pay test environment configuration.
      </p>
    </section>
  );
}
