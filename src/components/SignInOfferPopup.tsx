"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";

export function SignInOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [remainingPurchases, setRemainingPurchases] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let isActive = true;
    const supabase = createSupabaseBrowserClient();
    let activeUserId: string | null = null;
    let shownSinceSignIn = false;

    const maybeShowOffer = async (isLoggedIn: boolean) => {
      if (!isActive) return;

      if (!isLoggedIn) {
        setIsOpen(false);
        setRemainingPurchases(0);
        return;
      }

      try {
        const response = await fetch("/api/offers/new-user");
        if (!response.ok) {
          setIsOpen(false);
          return;
        }
        const data = (await response.json()) as {
          eligible?: boolean;
          remaining?: number;
        };
        if (!isActive) return;
        const eligible = Boolean(data.eligible);
        const remaining = data.remaining ?? 0;
        setRemainingPurchases(remaining);
        if (eligible && !shownSinceSignIn) {
          shownSinceSignIn = true;
          setIsOpen(true);
        } else {
          setIsOpen(false);
        }
      } catch {
        if (!isActive) return;
        setIsOpen(false);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN") {
        const userId = session?.user?.id ?? null;
        if (userId && userId !== activeUserId) {
          shownSinceSignIn = false;
        }
        activeUserId = userId;
        maybeShowOffer(Boolean(session?.user));
      }
      if (event === "SIGNED_OUT") {
        if (!isActive) return;
        activeUserId = null;
        shownSinceSignIn = false;
        setIsOpen(false);
        setRemainingPurchases(0);
      }
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  const closePopup = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 backdrop-blur-[2px]"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="w-full max-w-md overflow-hidden rounded-3xl border border-[#ec4899]/25 bg-white shadow-2xl"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.985 }
            }
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <div className="bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] px-6 py-4">
              <h2 className="text-xl font-semibold text-white">Welcome Offer</h2>
            </div>
            <div className="space-y-2 px-6 py-5">
              <p className="mt-2 text-sm text-black/70">
                You get <span className="font-semibold text-[#db2777]">15% discount</span>{" "}
                on your first <span className="font-semibold text-[#7c3aed]">3 purchases</span>.
              </p>
              <p className="mt-2 text-sm text-black/70">
                Remaining discounted purchases:{" "}
                <span className="font-semibold text-[#db2777]">{remainingPurchases}</span>
              </p>
              <button
                type="button"
                onClick={closePopup}
                className="mt-5 w-full rounded-full bg-black px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white hover:bg-black/90"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
