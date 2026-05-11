/**
 * One-off: fetch clothing-focused Unsplash image URLs via public napi search,
 * then emit FALLBACK_PRODUCTS TypeScript and SQL upsert rows.
 * Run: node scripts/generate-catalog.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function normalizeUrl(regular) {
  if (!regular) return null;
  try {
    const url = new URL(regular);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", "900");
    url.searchParams.set("q", "80");
    return url.toString();
  } catch {
    return null;
  }
}

async function searchUrls(queries, pagesPerQuery = 4) {
  const seen = new Set();
  const out = [];
  for (const q of queries) {
    for (let page = 1; page <= pagesPerQuery; page++) {
      const r = await fetch(
        "https://unsplash.com/napi/search/photos?query=" +
          encodeURIComponent(q) +
          "&per_page=30&page=" +
          page,
      );
      const j = await r.json();
      for (const res of j.results || []) {
        const u = normalizeUrl(res.urls?.regular || res.urls?.small);
        if (!u || seen.has(u)) continue;
        seen.add(u);
        out.push(u);
      }
      await new Promise((x) => setTimeout(x, 120));
    }
  }
  return out;
}

const kidsQueries = [
  "toddler outfit clothing",
  "kids casual clothes portrait",
  "children wearing sweater",
  "kids denim jacket",
  "little girl boy outfit fashion",
];
const teenQueries = [
  "teen streetwear outfit",
  "teenager hoodie jeans",
  "high school student fashion outfit",
  "teen casual sneakers outfit",
  "teen varsity jacket",
];
const youthQueries = [
  "young adult outfit street",
  "college student fashion outfit",
  "twenties casual blazer outfit",
  "urban youth fashion portrait",
  "campus style outfit",
];
const adultQueries = [
  "menswear outfit studio portrait",
  "womens fashion outfit portrait",
  "professional adult outfit blazer",
  "adult winter coat outfit",
  "tailored shirt outfit adult",
];

const productTemplates = {
  kids: [
    ["Soft Jersey Tee", "Breathable cotton tee made for everyday school and play."],
    ["Playground Joggers", "Stretch joggers with reinforced knees for active days."],
    ["Rain Shell Jacket", "Lightweight packable shell for sudden showers."],
    ["Color Pop Hoodie", "Cozy fleece hoodie with vibrant blocked panels."],
    ["Weekend Denim Shorts", "Soft denim shorts with adjustable waist for growing fits."],
    ["Organic Zip Hoodie", "GOTS-inspired cotton blend hoodie with smooth zipper."],
    ["Graphic Pocket Tee", "Fun illustrated tee with a roomy chest pocket."],
    ["Trail Sneaker Socks Pack", "Cushioned ankle socks built for PE and recess."],
    ["Sherpa Lined Parka", "Warm parka with plush lining for cold mornings."],
    ["Stripe Rugby Shirt", "Classic rugby stripes with snap placket detail."],
    ["Corduroy Overall Dress", "Soft cord dress-layer ready for tights and tees."],
    ["Velour Track Jacket", "Retro track jacket with contrast piping."],
    ["Sun Hoodie UPF", "Light hooded layer for sunny outdoor adventures."],
    ["Cargo Pocket Shorts", "Utility shorts with secure pockets for treasures."],
    ["French Terry Romper", "One-piece romper in breathable french terry."],
    ["Puffer Vest Layer", "Sleeveless insulated vest for transitional weather."],
    ["Bow Tie Occasion Set", "Smart shirt and bow tie pairing for celebrations."],
    ["Bubble Hem Dress", "Twirl-friendly dress with playful bubble hem."],
    ["Thermal Legging Duo", "Two-pack leggings with brushed warmth."],
    ["Camo Print Windbreaker", "Wind-resistant jacket with subtle camo story."],
    ["Pastel Knit Cardigan", "Button cardi in candy tones for layering."],
    ["Athletic Mesh Shorts", "Moisture-minded mesh shorts for sports practice."],
    ["Denim Chore Jacket", "Mini chore coat with oversize pockets."],
    ["Sparkle Party Skirt", "Tulle overlay skirt for birthdays and photos."],
    ["Snowflake Sweater", "Jacquard sweater with seasonal motif."],
    ["Convertible Mitten Clips", "Mittens that clip to cuffs—coat companion bundle."],
    ["Plaid Flannel Shirt", "Brushed flannel in classic tartan checks."],
    ["Sandwich Lunch Tee Bundle", "Three-pack basics for weekday rotations."],
    ["Stretch Skinny Jeans", "Flex denim that keeps up with playground sprints."],
    ["Quilted Barn Coat", "Country-inspired quilted jacket with cord trim."],
    ["Tennis Polo Dress", "Court-ready polo dress with pleated skirt."],
    ["Faux Fur Trim Parka", "Statement collar faux fur on a weather-ready shell."],
    ["Emoji Patch Backpack Tee", "Tee designed to pair with patch-themed styling."],
    ["Muslin Layer Set", "Double gauze top and bottom set for sensitive skin."],
    ["Skater Shoe Socks", "Crew-height socks with grip-ready cushioning."],
    ["Bright Ski Baselayer", "Stretch base layer for sledding layers."],
    ["Painter Stripe Overalls", "StripeOverall silhouette with durable clips."],
    ["Heart Patch Sweatshirt", "Fleece sweatshirt with embroidered heart patches."],
    ["Rainbow Terry Polo", "Towel-terry polo inspired by poolside days."],
    ["Forest Ranger Vest Set", "Explorer vest theme bundle with tee pairing."],
    ["Glow Trim Sneaker Tee", "Reflective trim tee for dusk walks with guardians."],
    ["Mini Peacoat Wool Blend", "Short peacoat with oversized buttons."],
    ["Butterfly Sleeve Dress", "Dress with airy flutter sleeves."],
    ["Camp Cabin PJ Set", "Matched PJ set in plaid brushed cotton."],
    ["Dino Spike Hoodie", "Playful hoodie with soft spike ridge detail."],
    ["Seaside Swim Cover-Up", "Quick-dry cover-up layer after swimming lessons."],
    ["Scholar Cardigan Twinset", "Twinset cardigan plus knit tank layering."],
    ["Trail Mix Cargo Pants", "Convertible cuff cargos for hikes."],
    ["Sticker Patch Denim", "Denim jacket panel ready for collectible patches."],
    ["Bright Pom Beanie Set", "Beanie and glove pairing with pom accent."],
  ],
  teen: [
    ["Oversized Logo Hoodie", "Dropped shoulder hoodie with tonal embroidery."],
    ["Distressed Slim Jeans", "Stretch denim with lived-in knee detail."],
    ["Retro Sneaker Crew Socks", "Crew socks pack tuned for sneaker rotation."],
    ["Quarter Zip Fleece", "Sport fleece pullover with contrast zipper."],
    ["Cargo Parachute Pants", "Wide-leg cargos with adjustable ankle toggles."],
    ["Varsity Wool Jacket", "Wool-blend varsity body with faux leather sleeves."],
    ["Basketball Practice Shorts", "Mesh-lined shorts with phone stash pocket."],
    ["Cord Cap Corduroy Shirt", "Cord shirt paired styling-ready with caps scene."],
    ["Checkerboard Slip-On Fit Tee", "Skate-influenced tee cut for relaxed drape."],
    ["Acid Wash Tee Bundle", "Two-pack tees with vintage wash variance."],
    ["Reflective Wind Pants", "Track pants with reflective lateral stripes."],
    ["Sherpa Trucker Jacket", "Hybrid sherpa body with denim trucker details."],
    ["Crop Bomber Layer", "Cropped bomber with ribbed bomber cuffs."],
    ["Tech Stretch Chinos", "Four-way stretch chinos for campus commutes."],
    ["Monochrome Layer Set", "Black-and-white coordinated hoodie plus jogger."],
    ["Studded Belt Skinny Jean", "Slim black denim styled with hardware-ready loops."],
    ["Campus Rugby Polo", "Thick knit rugby collar with contrast collar."],
    ["Graphic Anime Tee Capsule", "Illustrated tee capsule drop aesthetic."],
    ["Trail Runner Windbreaker", "Half-zip shell tuned for bike rides."],
    ["Flannel Shacket", "Heavy flannel overshirt with shirt-jacket weight."],
    ["Bucket Hat Outfit Tee", "Boxy tee ideal under bucket hat styling."],
    ["Patchwork Denim Shorts", "Artisan patch panels on relaxed denim shorts."],
    ["Stripe Tube Sock Pack", "Knee-high stripe socks for skate setups."],
    ["Polar Fleece Zip Vest", "Layering vest over hoodie combos."],
    ["Minimal Chest Rig Tee", "Utility-pocket tee with streamlined silhouette."],
    ["Ball Cap Cord Hat Bundle", "Headwear-ready bundle marketing coordinated tops."],
    ["Pastel Track Jacket", "Pastel tracksuit jacket matching separates."],
    ["Ripstop Trek Shorts", "Ripstop shorts with carabiner loop detail."],
    ["Glow Festival Hoodie", "UV-reactive ink hoodie for night events."],
    ["Deconstructed Hem Sweater", "Raw hem sweater with asymmetric cuff."],
    ["Low Rise Bootcut Jean", "Boot-friendly denim silhouette comeback fit."],
    ["Embroidery Rose Tee", "Rose chain-stitch embroidery across chest."],
    ["Double Layer Tank", "Fake-two layering tank for concert outfits."],
    ["Motor Zip Moto Pant", "Quilted knee moto pant styling."],
    ["Skate Chore Coat", "Durable coat influenced by skate culture layering."],
    ["Thermal Rib Mock Neck", "Ribbed mock neck base layer under jerseys."],
    ["Tape Stripe Windbreaker", "Contrast tape arms on translucent shell."],
    ["Box Pleat Mini Skirt", "Structured mini with pressed pleats."],
    ["Pearl Snap Western Shirt", "Western shirt with pearl snaps."],
    ["Digital Camo Cargo Short", "Pixel camo cargo shorts summer rotation."],
    ["Chenille Patch Hoodie", "Chenille university-style lettering hoodie."],
    ["Tech Cargo Vest", "Modular vest pockets over tees."],
    ["Wide Stripe Rugby Dress", "Rugby dress silhouette midi length."],
    ["Stacked Denim Jean", "Stacked leg denim tuned for chunky soles."],
    ["Reflective Puffer Vest", "Quilted vest with reflective yoke."],
    ["Argyle Knit Sweater Vest", "Preppy argyle sweater vest layering."],
    ["Paint Splatter Denim Jacket", "White denim jacket with splatter story."],
    ["Logo Tape Track Pants", "Side tape logos track silhouette."],
    ["Sunfade Overshirt", "Sun-faded overshirt wash unique each batch."],
    ["Contrast Stitch Carpenter Pant", "Carpenter pant with contrast stitching."],
  ],
  youth: [
    ["Tailored Oxford Shirt", "Crisp oxford with modern suppressed darting."],
    ["Relaxed Taper Denim", "Vintage wash denim with relaxed thigh taper."],
    ["Merino Crew Sweater", "Fine merino crew for internship-ready looks."],
    ["Technical Mac Coat", "Bonded mac coat that sheds drizzle downtown."],
    ["Knit Polo Shirt", "Structured knit polo bridging casual and smart."],
    ["Satin Bomber Jacket", "Minimal satin bomber for evening plans."],
    ["Selvedge Straight Jean", "Rigid selvedge straight leg rotation piece."],
    ["Wool Blend Topcoat", "Midi topcoat with notch lapel balance."],
    ["Relaxed Linen Blend Suit Separate Jacket", "Unconstructed blazer separate."],
    ["Jersey Travel Hoodie", "Compact hoodie fold-ready for weekend trips."],
    ["Pleated Wide Trouser", "Wide trouser with pressed pleat front."],
    ["Minimal Mockneck Tee", "Heavyweight mockneck tee anchor layering."],
    ["Leather Trim Sneaker Sock Kit", "Dress sock kit styled with leather trim sneakers."],
    ["Quilted Shirt Jacket", "Quilt-lined shirt jacket hybrid warmth."],
    ["Stripe Breton Long Sleeve", "Nautical breton stripe cotton jersey."],
    ["Cashmere Blend Scarf Coat Set", "Coat pairing styled with tonal scarf bundle."],
    ["Garment Dyed Chino", "Sun-faded garment dye chino casual Friday."],
    ["Technical Stretch Blazer", "Jersey-backed blazer for mobility."],
    ["Patch Pocket Chore Coat", "Chore coat with oversized patch pockets."],
    ["Slim Fit Turtleneck", "Second-skin turtleneck under suits."],
    ["Hybrid Swim Short", "Amphibious short water-to-brunch length."],
    ["Canvas Belted Trench", "Cotton canvas trench with storm flap."],
    ["Micro Cord Shirt", "Fine wale cord shirt autumn staple."],
    ["Running Sneaker Jogger", "Taper jogger tuned for tech sneakers."],
    ["Double Cloth Overshirt", "Two-layer cloth overshirt substantial handfeel."],
    ["Silk Blend Camp Collar", "Camp collar shirt with subtle sheen."],
    ["Raw Hem Straight Jean", "Straight jean with cropped raw hem."],
    ["Melton Varsity Stripe Coat", "Melton wool coat with varsity stripe sleeve."],
    ["Tech Wool Trouser", "Wool trouser with stretch interior."],
    ["Basket Weave Sweater", "Textured basket weave crew sweater."],
    ["Minimal Slip Dress Layer Kit", "Bias slip dress styled layering kit."],
    ["Relaxed Suit Vest Three Piece", "Matching vest anchor three-piece story."],
    ["Contrast Collar Dress Shirt", "Contrast collar dress shirt boardroom edge."],
    ["Painter Pant White Denim", "White denim painter pant creative studios."],
    ["Hybrid Down Shirt Jacket", "Down-filled shirt jacket crossover."],
    ["Compact Packable Poncho", "Packable poncho for festivals."],
    ["Ring Spin Tee Trio", "Three heavyweight ring spun tees."],
    ["Asymmetric Hem Skirt", "Wrap skirt asymmetric sweep."],
    ["Bonded Fleece Jacket", "Bonded fleece structured jacket."],
    ["Relaxed Corduroy Suit Pant", "Cord suit pant separates styling."],
    ["Trail Hybrid Sneaker Boot Sock Pack", "Sock pack tuned hybrid footwear."],
    ["Microcheck Suit Jacket", "Microcheck jacket separates mixing."],
    ["Soft Shoulder Overcoat", "Neapolitan-inspired soft shoulder coat."],
    ["Garment Bag Travel Blazer", "Wrinkle-recovery travel blazer fold kit."],
    ["Stripe Rugby Crewneck", "Rugby crewneck sweater hybrid."],
    ["Crop Tailored Trouser", "High-rise crop trouser ankle reveal."],
    ["Tech Stretch Vest Suit", "Performance vest under blazer layering."],
    ["Minimal Slip On Sneaker Tee Kit", "Box tee kit styled slip-on sneakers."],
    ["Heritage Flannel Lined Jean", "Flannel-lined jean winter commuter."],
    ["Studio Beanie Rib Knit Set", "Rib beanie coordinated scarf bundle."],
  ],
  adult: [
    ["Executive Wool Suit", "Two-piece wool suit with canvassed chest piece."],
    ["Italian Spread Collar Shirt", "Spread collar shirt with mother-of-pearl buttons."],
    ["Cashmere Crewneck Sweater", "Grade-A cashmere crew with plush hand."],
    ["Double Breasted Peacoat", "Naval-inspired peacoat with anchor buttons."],
    ["Selvedge Slim Jean", "Premium selvedge slim with chain stitch hem."],
    ["Silk Knit Tie Combo Shirt", "Dress shirt packaged with silk knit tie pairing."],
    ["Performance Travel Blazer", "Packable blazer with stretch lining."],
    ["Monk Strap Dress Shoe Sock Kit", "Dress socks curated monk strap pairing."],
    ["Heritage Tweed Jacket", "Unstructured tweed jacket countryside polish."],
    ["Oxford Button Down Bundle", "Three OCBD rotation bundle."],
    ["Merino Half Zip Sweater", "Half zip merino sweater conference layering."],
    ["Wide Leg Pleated Trouser", "High-rise pleated wide trouser editorial fit."],
    ["Minimal Sheath Dress", "Architectural sheath dress desk-to-dinner."],
    ["Leather Chelsea Boot Sock Pack", "Merino boot socks Chelsea pairing."],
    ["Down Parka With Fur Trim", "Cold-weather parka with removable trim."],
    ["Poplin Pajama Shirt Dress", "Extended shirt dress poplin drape."],
    ["Handkerchief Linen Suit", "Breathable linen suit resort formal."],
    ["Cable Knit Shawl Cardigan", "Shawl collar cable cardigan heritage."],
    ["Silk Shell Camisole Twin Pack", "Silk shell layering twin pack."],
    ["Relaxed Fit Chore Coat", "Heavy chore coat workshop aesthetic."],
    ["Tech Stretch Five Pocket Pant", "Five-pocket pant hidden stretch."],
    ["Evening Shawl Lapel Tuxedo Jacket", "Tux jacket separates eveningwear."],
    ["Cashmere Wrap Coat", "Belted wrap coat cashmere blend."],
    ["Micro Herringbone Suit Vest", "Vest separates micro herringbone."],
    ["Garment Dyed Field Jacket", "Field jacket sun-faded dye lot variance."],
    ["Stretch Poplin Dress Shirt", "Performance poplin shirt movement."],
    ["Relaxed Alpaca Crew", "Alpaca blend crew sweater softness."],
    ["Relaxed Tailored Short", "Tailored short summer suiting."],
    ["Heritage Denim Trucker Jacket", "Rigid denim trucker patina ready."],
    ["Minimal Shift Dress", "Shift dress clean seam architecture."],
    ["Merino Rollneck Sweater", "Rollneck merino winter base."],
    ["Bonded Leather Sneaker Care Kit Bundle", "Apparel bundle marketed sneaker care pairing."],
    ["Soft Structure Topcoat", "Topcoat soft shoulder pad light."],
    ["Silk Blend Evening Skirt", "Bias-cut evening skirt silk blend."],
    ["Relaxed Fit Gurkha Trouser", "Gurkha trouser high waist buckle."],
    ["Performance Polo Trio", "Three performance polos moisture minded."],
    ["Heritage Fair Isle Sweater", "Fair Isle crew festive subtle."],
    ["Tailored Culotte Pant", "Culotte pant pressed crease."],
    ["Minimal Trench Dress", "Trench-inspired dress storm flap detail."],
    ["Cashmere Blend Stadium Coat", "Stadium-length coat cashmere wool."],
    ["Garment Dyed Linen Shirt", "Linen shirt sunwash artisan dye."],
    ["Modern Kiltskirt Hybrid", "Hybrid tailored skirt panel architecture."],
    ["Stretch Wool Dress Pant", "Wool dress pant hidden stretch."],
    ["Heritage Fisherman Sweater", "Fisherman rib sweater coastal."],
    ["Silk Scarf Twin Pack Accessory Bundle", "Twin silk scarves apparel cross-sell bundle."],
    ["Relaxed Hooded Mac", "Hooded mac coat commuter rain."],
    ["Italian Flannel Suit Pant", "Flannel suit pant winter weight."],
    ["Minimal Cocoon Coat", "Cocoon silhouette coat oversized collar."],
    ["Performance Insulated Vest", "Insulated vest slim profile layering."],
    ["Heritage Blanket Stripe Scarf Coat Set", "Coat with oversized stripe scarf pairing."],
  ],
};

function slugify(cat, index, name) {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${cat}-${String(index + 1).padStart(2, "0")}-${base}`.slice(0, 80);
}

function priceFor(cat, index) {
  const spreads = {
    kids: [26, 165],
    teen: [39, 219],
    youth: [52, 289],
    adult: [49, 349],
  };
  const [lo, hi] = spreads[cat];
  const t = index / 49;
  const wave = Math.sin(index * 1.7) * 0.08;
  let p = lo + (hi - lo) * Math.min(1, Math.max(0, t + wave));
  return Math.min(hi, Math.max(lo, Math.round(p)));
}

function takeUnique(pool, n, seen) {
  const out = [];
  for (const u of pool) {
    if (seen.has(u)) continue;
    seen.add(u);
    out.push(u);
    if (out.length >= n) break;
  }
  if (out.length < n) {
    throw new Error(`Need ${n} unique urls from pool (have ${out.length}); widen searches`);
  }
  return out;
}

async function main() {
  console.error("Fetching image URLs…");
  const kidsU = await searchUrls(kidsQueries);
  const teenU = await searchUrls(teenQueries);
  const youthU = await searchUrls(youthQueries);
  const adultU = await searchUrls(adultQueries);

  const seenUrls = new Set();
  const kidsUrls = takeUnique(kidsU, 50, seenUrls);
  const teenUrls = takeUnique(teenU, 50, seenUrls);
  const youthUrls = takeUnique(youthU, 50, seenUrls);
  const adultUrls = takeUnique(adultU, 50, seenUrls);

  const categories = [
    ["kids", kidsUrls],
    ["teen", teenUrls],
    ["youth", youthUrls],
    ["adult", adultUrls],
  ];

  const products = [];
  for (const [cat, urls] of categories) {
    const templates = productTemplates[cat];
    urls.forEach((image_url, i) => {
      const [name, description] = templates[i];
      products.push({
        id: slugify(cat, i, name),
        name,
        description,
        price: priceFor(cat, i),
        category: cat,
        image_url,
        featured: i % 11 === 0,
        active: true,
      });
    });
  }

  const ts =
    `import type { Product, ProductCategory } from "@/types/product";

export const PRODUCT_CATEGORIES: Array<{
  value: ProductCategory;
  label: string;
}> = [
  { value: "kids", label: "Kids" },
  { value: "teen", label: "Teen" },
  { value: "youth", label: "Youth" },
  { value: "adult", label: "Adult" },
];

export const FALLBACK_PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};
`;

  const sqlLines = [
    `insert into public.products (id, name, description, price, category, image_url, featured, active)`,
    `values`,
  ];
  const vals = products.map((p) => {
    const esc = (s) => "'" + String(s).replace(/'/g, "''") + "'";
    return `  (${esc(p.id)}, ${esc(p.name)}, ${esc(p.description)}, ${p.price}, ${esc(p.category)}, ${esc(p.image_url)}, ${p.featured}, ${p.active})`;
  });
  sqlLines.push(vals.join(",\n"));
  sqlLines.push(`on conflict (id) do update set`);
  sqlLines.push(`  name = excluded.name,`);
  sqlLines.push(`  description = excluded.description,`);
  sqlLines.push(`  price = excluded.price,`);
  sqlLines.push(`  category = excluded.category,`);
  sqlLines.push(`  image_url = excluded.image_url,`);
  sqlLines.push(`  featured = excluded.featured,`);
  sqlLines.push(`  active = excluded.active,`);
  sqlLines.push(`  updated_at = now();`);

  const existingSql = fs.readFileSync(path.join(root, "supabase/step-3-products.sql"), "utf8");
  const insertIdx = existingSql.indexOf("\ninsert into public.products");
  const preamble =
    insertIdx === -1
      ? existingSql.trimEnd() + "\n\n"
      : existingSql.slice(0, insertIdx).trimEnd() + "\n\n";

  fs.writeFileSync(path.join(root, "src/lib/constants/products.ts"), ts, "utf8");
  fs.writeFileSync(path.join(root, "supabase/step-3-products.sql"), preamble + sqlLines.join("\n") + "\n", "utf8");

  console.error("Wrote src/lib/constants/products.ts and supabase/step-3-products.sql");
  console.log(JSON.stringify({ kids: kidsUrls.length, teen: teenUrls.length, youth: youthUrls.length, adult: adultUrls.length }));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
