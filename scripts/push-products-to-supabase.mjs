/**
 * Upserts FALLBACK_PRODUCTS from src/lib/constants/products.ts into Supabase.
 * Requires SUPABASE_SERVICE_ROLE_KEY in .env.local (Dashboard → Settings → API).
 *
 * Usage: node scripts/push-products-to-supabase.mjs
 */

import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function loadEnvLocal() {
  const p = path.join(root, ".env.local");
  if (!fs.existsSync(p)) return;
  const text = fs.readFileSync(p, "utf8").replace(/^\uFEFF/, "");
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    let val = t.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  }
}

function parseFallbackProducts(ts) {
  const marker = "export const FALLBACK_PRODUCTS";
  const i = ts.indexOf(marker);
  if (i === -1) throw new Error("FALLBACK_PRODUCTS not found in products.ts");
  const eq = ts.indexOf("=", i);
  const open = ts.indexOf("[", eq);
  if (open === -1) throw new Error("Missing array start");
  let depth = 0;
  let end = -1;
  for (let j = open; j < ts.length; j++) {
    const c = ts[j];
    if (c === "[" || c === "{") depth++;
    else if (c === "]" || c === "}") {
      depth--;
      if (depth === 0 && c === "]") {
        end = j;
        break;
      }
    }
  }
  if (end === -1) throw new Error("Could not find end of FALLBACK_PRODUCTS array");
  const json = ts.slice(open, end + 1);
  return JSON.parse(json);
}

async function main() {
  loadEnvLocal();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url?.trim()) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL in .env.local.");
    process.exit(1);
  }
  if (!serviceRole?.trim()) {
    console.error(
      "Missing SUPABASE_SERVICE_ROLE_KEY in .env.local.\n" +
        "Supabase → Project Settings → API → Project API keys → service_role (secret).\n" +
        "This key bypasses RLS so we can upsert products; never expose it in client code.",
    );
    process.exit(1);
  }

  const tsPath = path.join(root, "src/lib/constants/products.ts");
  const products = parseFallbackProducts(fs.readFileSync(tsPath, "utf8"));

  const supabase = createClient(url, serviceRole, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const batchSize = 40;
  for (let i = 0; i < products.length; i += batchSize) {
    const batch = products.slice(i, i + batchSize).map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      image_url: p.image_url,
      featured: p.featured,
      active: p.active,
    }));

    const { error } = await supabase.from("products").upsert(batch, {
      onConflict: "id",
    });

    if (error) {
      console.error("Upsert failed:", error.message);
      process.exit(1);
    }
    console.error(`Upserted ${Math.min(i + batch.length, products.length)} / ${products.length}`);
  }

  console.error("Done. Products table synced.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
