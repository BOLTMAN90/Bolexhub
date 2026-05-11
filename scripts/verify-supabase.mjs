const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const healthUrl = `${baseUrl}/api/health/supabase`;

const run = async () => {
  try {
    const response = await fetch(healthUrl);
    const body = await response.json();

    if (!response.ok) {
      console.error("Supabase verification failed.");
      console.error(`URL: ${healthUrl}`);
      console.error(JSON.stringify(body, null, 2));
      process.exit(1);
    }

    console.log("Supabase verification passed.");
    console.log(`URL: ${healthUrl}`);
    console.log(JSON.stringify(body, null, 2));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown verification error";
    console.error("Supabase verification request failed.");
    console.error(`URL: ${healthUrl}`);
    console.error(message);
    process.exit(1);
  }
};

run();
