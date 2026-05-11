const getRequiredEnv = (name: string, hint?: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. ${hint ?? "Add it to .env.local and restart the dev server."}`,
    );
  }
  return value;
};

const getOptionalEnv = (name: string): string | undefined => process.env[name];

export const getSupabasePublicEnv = () => {
  // NEXT_PUBLIC vars must be referenced statically for browser bundling.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return {
    NEXT_PUBLIC_SUPABASE_URL:
      supabaseUrl ??
      getRequiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      supabaseAnonKey ??
      getRequiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  };
};

export const getSupabaseServiceRoleKey = () =>
  getOptionalEnv("SUPABASE_SERVICE_ROLE_KEY");

export const getStripeSecretKey = () => {
  return getRequiredEnv("STRIPE_SECRET_KEY");
};

export const getStripeWebhookSecret = () => {
  return getRequiredEnv("STRIPE_WEBHOOK_SECRET");
};

export const getAppUrl = () => {
  const appUrl = getOptionalEnv("NEXT_PUBLIC_APP_URL");
  if (appUrl) {
    return appUrl;
  }
  return "http://localhost:3000";
};

export const getStripePublishableKey = () =>
  getRequiredEnv(
    "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
    "Add it to .env.local for client Stripe initialization.",
  );
