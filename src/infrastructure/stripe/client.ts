import Stripe from "stripe";

import { getStripeSecretKey } from "@/lib/env";

export const getStripeClient = () =>
  new Stripe(getStripeSecretKey(), {
    apiVersion: "2026-04-22.dahlia",
  });
